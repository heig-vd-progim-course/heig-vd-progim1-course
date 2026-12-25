# Instructions pour les agents

Ce fichier décrit les conventions du dépôt du cours ProgIM1. Il s'adresse aux
assistants de rédaction (Claude, GitHub Copilot, etc.) et aux personnes qui
reprendraient ce cours.

Il décrit **comment** écrire dans ce dépôt. La procédure de préparation d'une
séance, elle, vit dans le skill Claude `preparer-une-seance-progim1`.

## Le cours

Programmation 1 (ProgIM1), HEIG-VD, filière Ingénierie des médias. Première
unité d'enseignement de programmation : le public n'a jamais programmé.

- Site publié :
  <https://heig-vd-progim-course.github.io/heig-vd-progim1-course/>
- Langue du cours : français. Langue du code : anglais.
- Langage enseigné : Java, avec un JDK 25 (LTS) et IntelliJ IDEA.
- Licence : CC BY-SA 4.0.

### Philosophie

Reprise de celle du cours DAI de L. Delafontaine
([référence](https://github.com/heig-vd-dai-course/heig-vd-dai-course/tree/main/99.99-resources-for-the-teaching-staff#philosophy-of-the-course))
:

- **Droit au but** : ne pas faire perdre de temps. Court, efficace, utile.
- **Ouvert** : tout le contenu est public, critiquable et modifiable.
- **Résilient** : une autre personne doit pouvoir reprendre ce travail.
- **Liberté** : les personnes travaillent sur ce qui les intéresse.
- **Shit happens** : se tromper est normal, et doit pouvoir se dire.

Deux conséquences concrètes sur la rédaction :

- on donne la canne à pêche, pas le poisson : renvoyer à la documentation
  officielle plutôt que recopier une réponse ;
- le support écrit est la référence, les présentations n'en sont qu'un résumé.

### Dépôts de référence

- [ProgServ1](https://github.com/heig-vd-progserv-course/heig-vd-progserv1-course) -
  le modèle de qualité et de ton à viser.
- [UPInfo](https://github.com/heig-vd-upinfo-course/heig-vd-upinfo-course) - le
  modèle de site, en Starlight là où nous utilisons Zensical.
- [DAI](https://github.com/heig-vd-dai-course/heig-vd-dai-course) - la
  philosophie et les contenus Java avancés.

## Règles de rédaction

1. **Français** pour tout le contenu, **anglais** pour les identifiants de code.
2. **Langage épicène** : _"la personne qui étudie"_, _"les personnes"_. Éviter
   _"l'étudiant"_ et les doublets lourds.
3. **Apostrophes simples** (`'`), jamais typographiques.
4. **Pas d'émojis**, nulle part, y compris dans le `README.md`.
5. **Prettier**, règle à 80 caractères, UTF-8, fins de ligne LF, tabulations.
6. **Vouvoiement** des personnes qui étudient. Ton direct, phrases courtes, pas
   de remplissage. On peut être sec, jamais méprisant.
7. **Pas de promesse creuse** : si une difficulté existe, on la nomme.
8. **Des séances, pas des semaines** : les horaires ne sont pas toujours
   hebdomadaires. On écrit _"la séance précédente"_, _"avant la séance
   suivante"_, jamais _"la semaine dernière"_ ni _"dans une semaine"_.

### Ce qu'on évite

- Les formules d'encouragement vides (_"c'est très simple !"_). Si c'est simple,
  ça se voit ; si ça ne l'est pas, le dire est plus utile.
- Les analogies filées sur plus de deux phrases.
- Les listes de plus de six éléments sans sous-titres.

## Structure du dépôt

```text
docs/                        contenu du site Zensical
  index.md                   accueil, objectifs généraux, programme
  00-organisation/           modalités, évaluation, mini-projet, outils
  01-seances/
    index.md                 programme détaillé des 12 séances
    NN-nom-de-la-seance/     séance développée : vue d'ensemble + sous-pages
    NN-nom-de-la-seance.md   séance encore à l'état d'esquisse
  99-ressources/
presentations/
  NN-nom-de-la-seance/
    PRESENTATION.md          source Marp
    images/                  diagrammes PlantUML (.puml) et SVG générés
materiel/
  NN-nom-de-la-seance/       sources du matériel à imprimer (script Python vers HTML)
    videos/                  sources Manim des vidéos de la séance, s'il y en a
evaluations/
  questions-insecables.lua   filtre Pandoc : une question ne se coupe pas
  nom-de-levaluation/
    NOM.md                   source Pandoc de l'énoncé
    images/                  diagrammes PlantUML (.puml) et PNG générés
.marp/                       config.yaml et theme.css, ne pas modifier le thème (voir Conventions Marp)
zensical.toml                configuration du site, dont la navigation
generate-presentations.sh    Marp vers docs/presentations/ (HTML et PDF)
generate-diagrams.sh         PlantUML vers SVG, à côté des sources (docs/ et presentations/)
generate-evaluations.sh      Pandoc vers docs/00-organisation/ (PDF versionnés)
generate-videos.sh           Manim vers docs/01-seances/NN-nom/videos/ (MP4 versionnés)
check-presentations.py       contrôle de débordement des diapositives
```

`docs/presentations/` et `site/` sont **générés** : ne rien y écrire à la main,
ils sont ignorés par Git.

### Dossiers hérités

Les dossiers `00.00-template/` à `12.01-recapitulatif-de-lunite-denseignement/`
sont l'ancienne structure, antérieure au passage à Zensical. Ils contiennent des
exercices et des exemples de code qui n'ont pas encore été repris.

**Ne rien y ajouter.** Ils seront déplacés dans `archive/` au fur et à mesure
que leur contenu est repris dans `docs/`.

## Anatomie d'une séance

Une séance fait **quatre périodes de 45 minutes, soit 180 minutes
d'enseignement, plus 30 minutes de pause**. Tout déroulé doit totaliser
exactement cela.

Une séance développée est un dossier :

```text
docs/01-seances/NN-nom-de-la-seance/
  index.md                   vue d'ensemble
  01-premier-sujet.md        théorie ou activité
  02-deuxieme-sujet.md
```

### L'`index.md` d'une séance

Dans cet ordre :

1. Titre `# Séance NN - Nom`, puis l'attribution et la licence.
2. `## Ressources annexes` : liens vers la présentation web et PDF, puis vers
   chaque sous-page.
3. `## Objectifs` : un paragraphe qui relie la séance à la précédente, puis _"À
   la fin de cette séance, vous devriez être capable de :"_ suivi d'une liste de
   verbes d'action.
4. `## Déroulé` : un tableau minuté, colonnes Temps, Durée, Contenu, avec les
   pauses. Suivi d'une `### Note sur la gestion du temps` qui dit ce qu'on coupe
   si la séance déborde, et ce qu'on ne coupe jamais.
5. `## Méthodes d'enseignement et d'apprentissage`.
6. `## Méthodes d'évaluation`.
7. `## À faire pour la séance suivante`.

### Les sous-pages

Une sous-page par activité ou par bloc de théorie. Chacune commence par son
objectif en deux phrases, et les pages d'activité portent une règle unique
énoncée en gras.

**Les pages de séance ne contiennent rien qui s'adresse à l'enseignant.**
Matériel à préparer, pièges observés, ce qu'il faut faire émerger au débriefing,
ce qu'il ne faut pas donner tout de suite : tout cela vit dans
`docs/98-equipe-enseignante/NN-nom-de-la-seance.md`.

Une séance développée a donc deux pages de tête : son `index.md` dans
`01-seances/`, qui s'adresse aux personnes qui étudient, et sa page dans
`98-equipe-enseignante/`, qui s'adresse à qui donne le cours. La première
renvoie à la seconde par une ligne de ses _"Ressources annexes"_, et la seconde
renvoie à la première.

### La page pour l'équipe enseignante

`docs/98-equipe-enseignante/NN-nom-de-la-seance.md`, dans cet ordre :

1. Un renvoi vers le support de cours de la séance.
2. `## Ce que la séance doit produire` : l'intention réelle, en trois lignes. Ce
   que l'on veut qu'il reste si tout le reste est oublié.
3. `## Avant la séance` : matériel, tests à faire, courriels à envoyer. Sous
   forme de tableau quand il y a plus de trois éléments.
4. Une section par activité ou par phase : ce qu'il faut faire, ce qu'il ne faut
   pas faire, ce qui rate habituellement.
5. Ce qui se comprime et ce qui ne se comprime jamais si la séance déborde.

Ces pages sont publiques et dans la navigation. C'est assumé : quelqu'un doit
pouvoir reprendre ce cours sans deviner pourquoi les choses sont faites ainsi.
Une admonition sur la page d'accueil de la section prévient les personnes qui
étudient de ce qu'elles y trouveront.

### Les séances à l'état d'esquisse

Un fichier unique `NN-nom.md` contenant un bloc
`!!! warning "Contenu à rédiger"`, puis `## Intention`,
`## Objectifs pressentis` et `## Activité pressentie`. Cela permet au programme
d'être lisible avant que le contenu existe.

Quand une esquisse devient une séance développée, **supprimer le fichier
`NN-nom.md`** : un fichier hors navigation traîne sinon indéfiniment.

## Conventions Zensical

Le site utilise [Zensical](https://zensical.org/) et les extensions Markdown de
Material for MkDocs. Les admonitions GitHub (`> [!NOTE]`) **ne fonctionnent
pas** ici.

```markdown
!!! note "Titre facultatif"

    Corps de l'admonition, indenté de quatre espaces.

??? note "Bloc repliable"

    Pour ce qui est facultatif ou pour aller plus loin.

=== "Premier onglet"

    Contenu du premier onglet.

=== "Deuxième onglet"

    Contenu du deuxième onglet.
```

Types utilisés : `note`, `tip`, `warning`, `danger`. Avec parcimonie.

Les diagrammes sont en Mermaid dans un bloc ` ```mermaid `. Donner un libellé à
chaque nœud : un nœud vide casse le rendu.

### Les quiz

Un quiz à choix multiple s'écrit avec une liste de cases à cocher dans un bloc
`quiz`. La bonne réponse est cochée, l'explication facultative s'affiche une
fois la bonne réponse trouvée, avec des confettis :

```markdown
<div class="quiz" markdown>

`average` vaut 4. Que vaut `average > 4` ?

- [ ] `true`
- [x] `false`

<div class="quiz-explanation" markdown>

`>` est strictement plus grand.

</div>

</div>
```

Le comportement est dans `docs/javascripts/quiz.js`, le style dans
`docs/stylesheets/quiz.css`, les confettis viennent de `@tsparticles/confetti`
comme dans UPInfo. Le quiz compte les essais : si la bonne réponse n'est pas
trouvée du premier coup, il le dit et suggère de relire la section. Une seule
bonne réponse par quiz, et chaque mauvaise réponse vise une idée fausse
précise : un distracteur absurde ne mesure rien.
Dans la présentation, le même quiz se pose en deux diapositives, la question
avec les choix A à D, puis la réponse.

### Les problèmes de Parsons

Un problème de Parsons fait remettre dans l'ordre des lignes de code mélangées.
Le code s'écrit **dans le bon ordre**, dans un bloc `parsons` ; le script le
mélange à l'affichage. On déplace les lignes à la souris, au doigt ou avec les
flèches du clavier, puis on clique sur _Valider ma solution_ : rien n'est
vérifié avant, pour qu'on ne puisse pas gagner en déplaçant les lignes au
hasard. Chaque validation est un essai compté. Au-delà de trois essais sans
succès, un message suggère de retravailler la matière, sans bloquer la suite.
`data-attempts="5"` sur le `<div>` change ce seuil. Les confettis partent au
bon ordre :

````markdown
<div class="parsons" markdown>

Ce programme affiche `3`, `2`, `1`, puis `Partez !`.

```java
public class Main {
    ...
}
```

<div class="parsons-explanation" markdown>

Explication facultative, affichée une fois l'ordre trouvé.

</div>

</div>
````

Le comportement est dans `docs/javascripts/parsons.js`, le style dans
`docs/stylesheets/parsons.css`. Le bloc de code n'a ni `title`, ni `linenums`,
ni `hl_lines`. L'indentation est conservée et sert d'indice. Deux lignes au
texte identique (deux `}` au même niveau) sont interchangeables. Les lignes
vides sont ignorées.

Quand plusieurs ordres sont justes (deux déclarations qui peuvent s'échanger,
par exemple), écrire chaque autre ordre accepté dans un **bloc de code
supplémentaire**, juste après le premier, avec exactement les mêmes lignes.
Seul le premier bloc est affiché ; les suivants ne servent qu'à la
vérification. Le dire aussi dans l'explication.

### La navigation

Elle est définie à la main dans `zensical.toml`, clé `nav`. **Une table en ligne
TOML doit tenir sur une seule ligne** : ne jamais retourner à la ligne à
l'intérieur d'une accolade, le fichier ne se parse plus.

Toute page ajoutée doit être ajoutée à `nav`, et toute page retirée doit en être
retirée.

## Support et présentation restent synchronisés

Toute modification d'une présentation se reporte **dans le même mouvement**
dans le support de cours, et inversement : mêmes exemples, mêmes valeurs,
mêmes sorties. La présentation résume le support, elle ne le contredit
jamais. Avant de livrer, relire les deux côte à côte pour la séance touchée.

## Conventions Marp

Une présentation par séance, dans `presentations/NN-nom-de-la-seance/`.

### En-tête

```markdown
---
marp: true
---

<!--
theme: custom-marp-theme
size: 16:9
paginate: true
author: V. Guidoux, avec l'aide de Claude
title: HEIG-VD ProgIM1 Course - [Sujet]
description: [Description] pour l'unité d'enseignement ProgIM1 enseignée à la HEIG-VD, Suisse
url: https://heig-vd-progim-course.github.io/heig-vd-progim1-course/presentations/NN-nom/
header: "**[Sujet]**"
footer: '[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/) - [CC BY-SA 4.0](https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md)'
headingDivider: 2
math: mathjax
-->
```

### Règles

- `headingDivider: 2` découpe les diapositives sur les titres. **Ne jamais
  utiliser `---` pour séparer deux diapositives** : les seuls `---` autorisés
  sont ceux des lignes 1 et 3.
- Thème `custom-marp-theme`, jamais `default`. Ne pas ajouter de `<style>`.
  On ne modifie pas le thème, sauf pour lui ajouter des classes, et sauf la
  règle qui écrit l'adresse du support en clair sous le pied de page (voir
  _"Pour les personnes qui révisent avec une IA"_).
- Ordre des diapositives : titre, _"Retrouvez plus de détails dans le support de
  cours"_, _"Réviser avec une IA ?"_, rappel de la séance précédente, objectifs,
  contenu, _"À vous de jouer !"_, questions. Puis, s'il y en a, les annexes
  _Pour aller plus loin_ : chaque diapositive d'annexe porte dans son en-tête
  (`<!-- _header: ... -->`) qu'elle est facultative et non évaluée.
- **Pas de diapositive de planning** : ni programme minuté de la séance, ni
  déroulé d'un atelier ou d'une activité. Le déroulé vit dans le support ;
  une diapositive d'atelier ne porte que sa règle.
- **Pas d'illustrations** dans les présentations : ni photo, ni fond
  (`![bg]`), ni diapositive de sources. Le texte et le code suffisent.
- Première exception : les **diagrammes**, écrits en PlantUML. La source
  `.puml` vit dans `presentations/NN-nom/images/`, le SVG est généré à côté
  par `generate-diagrams.sh`, et la diapositive l'insère avec
  `![h:420](./images/nom.svg)`. Le même diagramme peut figurer dans le
  support en Mermaid.
- Seconde exception : les **vidéos** d'algorithme (voir _Les vidéos_). La
  diapositive montre la version **sans texte**, que l'on commente en classe,
  avec sa phrase de légende sous la vidéo. L'affiche, dans `images/`, la
  remplace dans le PDF.
- **Chaque diapositive renvoie à son chapitre du support.** Juste sous son
  titre, une directive locale remplace le pied de page : le pied habituel,
  avec en plus un lien `[Support : Titre du chapitre](URL#ancre)` entre
  _"ProgIM1 2026-2027"_ et la licence. Les diapositives `(1/n)` d'un même
  chapitre portent le même lien. Les ancres sont celles du site construit.

  ```markdown
  ## Étape 4 : parcourir une ligne

  <!-- _footer: "[**HEIG-VD**](https://heig-vd.ch) - [ProgIM1 2026-2027](...) - [Support : Étape 4 : parcourir une ligne](https://heig-vd-progim-course.github.io/heig-vd-progim1-course/01-seances/09-tableaux-a-deux-dimensions/01-des-lignes-et-des-colonnes/#etape-4-parcourir-une-ligne) - [CC BY-SA 4.0](...)" -->
  ```

### Pour les personnes qui révisent avec une IA

Des personnes donnent le PDF des diapositives à une IA (Claude, ChatGPT) pour
en tirer une théorie. Les diapositives ne suffisent pas : on les renvoie vers
le support, en trois endroits, tous visibles.

- **Sous chaque pied de page, l'adresse du chapitre en clair.** Le lien
  _"Support : ..."_ ne garde son adresse que dans l'annotation du PDF, et le
  texte qu'en extrait une IA ne la contient pas. Une règle du thème l'écrit en
  petit pour tout lien du pied de page vers une page du site, sauf l'accueil :
  rien à faire dans les fichiers des présentations.
- **Sur _"Retrouvez plus de détails"_, une note `ai-note`** qui s'adresse à la
  personne, pas à l'IA : _"Si vous lisez ces lignes à travers une IA..."_.
  Testé : une note qui donne des consignes à l'IA est signalée comme une
  instruction venue du document, et l'IA dit qu'elle ne la suit pas. Un
  message à la personne est relayé tel quel.
- **Juste après, la diapositive _"Réviser avec une IA ?"_**, avec la question
  _"Avez-vous lu le support de cours avant ces diapositives ?"_ et le prompt
  à copier.

Le texte de ces deux diapositives est le même dans toutes les présentations ;
seul le pied de page change. Ne jamais cacher le message (texte transparent ou
minuscule) : une IA le prend pour une injection de prompt, et une personne qui
le découvre y voit un piège.

### Densité

Les lignes de code et les traces d'erreur longues débordent en largeur. Sur une
diapositive, citer la ligne utile en code en ligne et renvoyer au support pour
le message complet. Une diapositive trop chargée se découpe en `(1/2)` et
`(2/2)`.

### La sortie console (à partir de la séance 10)

Une sortie console se montre **exactement comme dans la console** : un bloc
` ```text `, une ligne par ligne affichée, saisie comprise, sur une seule
diapositive. Jamais résumée sur une ligne (`` `4.5`, `3`, `4` ``).

- Quand le code et sa sortie tiennent ensemble, deux colonnes dans la
  proportion d'or, le code à gauche, la sortie à droite :

  ```markdown
  <div class="golden-columns">
  <div>

  (bloc java)

  </div>
  <div>

  (bloc text)

  </div>
  </div>
  ```

- Les deux colonnes ne servent que si les lignes de la sortie sont courtes. Une
  sortie aux lignes longues (une trace, un message avec `getMessage()`) va sur
  sa propre diapositive, en pleine largeur, juste après celle du code.
- Une ligne de code ne revient jamais à la ligne. Marp réduit un bloc trop
  large plutôt que de le couper ; si le texte devient trop petit pour être lu,
  on découpe la diapositive, on ne coupe pas la ligne.
- La classe `golden-columns` est la seule ajoutée au thème pour cette règle.

Les séances 01 à 09 ne suivent pas encore cette règle.

**Avant de livrer, lancer le contrôle :**

```sh
python3 check-presentations.py
```

Il mesure chaque diapositive avec le thème du dépôt et signale ce qui dépasse.
Aucun débordement ne doit subsister.

## Évaluations et examens blancs

Les sources vivent dans `evaluations/`, en Markdown pour Pandoc, sur le modèle
de l'évaluation à blanc du cours MSCI de V. Guidoux : en-tête LaTeX avec
`fancyhdr`, tableau du nom, parties par type de question, cases à cocher
`- [ ]`, code numéroté avec `{.java .numberLines}`.

- Seul l'énoncé est publié : la correction se fait collectivement en classe.
  Le corrigé vit hors de ce dépôt public, dans le dossier
  `heig-vd-progim1-course-evaluations` de l'enseignant : mêmes questions, bonnes
  cases cochées `- [x]`, puis un bloc `> **Corrigé** :` qui renvoie à la séance
  et à la page du support.
- Un examen blanc ne pose que des situations déjà rencontrées dans les supports
  et les ateliers : mêmes programmes, mêmes valeurs, mêmes erreurs.
- Toute sortie et tout message d'erreur cités ont été obtenus en exécutant le
  programme avec le JDK du cours, comme pour les exemples du support.

Le matériel à imprimer d'une séance (cartes d'activité, par exemple) suit la
même logique : une source dans `materiel/NN-nom-de-la-seance/`, un PDF
versionné dans `docs/98-equipe-enseignante/materiel/`, régénéré à chaque
modification de la source. Le script de chaque séance ne contient que ses
cartes ; la mise en page, la coloration du code et le rendu des diagrammes
sont dans `materiel/cartes.py`. Les diagrammes des cartes s'écrivent en
PlantUML, dans `materiel/NN-nom-de-la-seance/diagrammes/`, comme ceux des
présentations : jamais en HTML ou en image dessinée à la main.

`./generate-evaluations.sh` produit les PDF dans `docs/00-organisation/`, d'où
la page _Évaluation_ les publie. Le workflow GitHub n'a ni Pandoc ni LaTeX : les
PDF sont **versionnés**, et se régénèrent à chaque modification d'une source.

## Les vidéos

Une vidéo montre ce qu'un texte montre mal : un algorithme qui déplace des
valeurs (séance 11). Elle ne remplace jamais le support, et ne vient jamais
avant que les personnes aient essayé à la main.

- Sources Manim dans `materiel/NN-nom-de-la-seance/videos/`, avec un
  `render.sh` et un `README.md`. Image Docker de Manim figée par son
  empreinte, police versionnée dans `fonts/`, et le rendu échoue si la police
  est remplacée. `./generate-videos.sh` refait les vidéos des dossiers qui ont
  un `render.sh` ; les MP4 sont **versionnés** dans
  `docs/01-seances/NN-nom-de-la-seance/videos/`, le workflow GitHub n'ayant pas
  Manim. Les vidéos de la séance 10, antérieures, ont leur propre
  `fabriquer-videos.sh`.
- Dans le `<video>` du support, `src` et `href` s'écrivent **relativement au
  fichier `.md`** (`videos/nom.mp4`), que Zensical réécrit ; `poster`,
  qu'il ne réécrit pas, s'écrit relativement à la page publiée
  (`../videos/nom.jpg`). Les deux sont justes : ne pas les harmoniser.
- **Aucun son.** Deux versions de même durée : avec une phrase sous l'image
  pour le support, sans phrase pour les diapositives.
- Fond blanc, Atkinson Hyperlegible, contrastes WCAG AA, aucun clignotement.
  Un état n'est jamais porté par la couleur seule : bord, motif, position ou
  symbole le doublent.
- Dans le support : `<video controls preload="metadata">`, jamais de lecture
  automatique ni de boucle, une affiche, un `aria-label`, une légende des
  états sous la vidéo, et une **description complète** dans un bloc repliable,
  générée par le même code que l'animation (WCAG 1.2.1).
- Les valeurs de la vidéo sont celles des exemples exécutés : même main, même
  ordre, même sortie.

## Exemples de code

- Java, identifiants en anglais, commentaires en français.
- **Exécuter chaque exemple avant de l'écrire dans le support**, et coller la
  sortie réelle. Ne jamais écrire de sortie de mémoire : les valeurs à virgule
  flottante et les messages d'erreur ne s'inventent pas.
- Un exemple ne doit utiliser **aucune notion non encore enseignée**. Pas de
  boucle avant la séance qui les introduit, pas de tableau, pas de saisie
  clavier. Cette règle est la plus facile à enfreindre sans s'en rendre compte.
- Les messages d'erreur sont donnés en entier, avec le nom du fichier et le
  numéro de ligne.
- **Une opération, deux opérandes.** Dès qu'une expression arithmétique
  enchaîne plus d'un opérateur, des parenthèses explicites fixent l'ordre :
  `(distanceKm / speedKmh) * 60`, `((celsius * 9) / 5) + 32`,
  `(exam * 0.6) + (project * 0.4)`. On ne compte jamais sur la priorité des
  opérateurs dans un exemple. Exception : les pages qui enseignent justement
  la priorité (séance 04), où l'expression sans parenthèses est l'objet de
  l'exemple. La concaténation de texte (`"a" + b + "c"`) n'est pas concernée.
  Règle en vigueur à partir de la séance 05.
- **Des valeurs calculables de tête.** Choisir des arguments qui donnent des
  résultats ronds, vérifiables sans calculatrice (`computeWalkingMinutes(10, 5)`
  donne 120), sauf quand l'exemple porte précisément sur un résultat
  surprenant (virgule flottante, division entière).
- **Une fonction commence par un verbe anglais.** Une fonction fait une
  action : son nom le dit. `computeAverage`, `readGuess`, `printHistory`,
  `getDayName`, `convertToFahrenheit`, et non `average` ou `dayName`. Les
  prédicats qui rendent un `boolean` commencent par `is`, `has` ou `can` :
  `isValidGrade`, `hasPassed`, `canVote`. Une variable, elle, porte un nom.

### Toujours le fichier entier (à partir de la séance 05)

Les personnes peinent avec le cadre `public class Main { public static void
main(...) }`. Un extrait de trois lignes ne s'exécute pas tel quel, et elles
ne savent pas où le placer. Dans le support, **chaque exemple Java montre le
fichier `Main.java` complet**, numéroté, avec les lignes utiles surlignées :

````markdown
```java title="Main.java" linenums="1" hl_lines="2-5 12"
public class Main {
    ...
}
```
````

- `hl_lines` surligne les lignes **ajoutées ou modifiées**, ou celle que cite
  le message d'erreur. Les numéros de `linenums` sont ceux du compilateur :
  `Main.java:9` désigne la ligne 9 affichée.
- Quand un exemple transforme le précédent, deux onglets `=== "Avant"` et
  `=== "Après"`, chacun avec le fichier entier. Dans _Avant_, on surligne ce
  qui va disparaître ou changer ; dans _Après_, ce qui est nouveau. Une phrase
  sous les onglets dit ce qui a été ajouté, modifié et supprimé.
- Une ligne isolée reste possible **en code en ligne**, dans une phrase, quand
  elle n'a pas vocation à être exécutée seule.
- Dans les présentations, Marp ne sait pas surligner : le fichier entier reste
  la règle quand il tient sur la diapositive (douze lignes au plus sans texte),
  et le titre de la diapositive désigne les lignes utiles. Sinon, découper en
  `(1/2)` et `(2/2)`.
- Les ateliers peuvent contenir des **bugs placés exprès**, à faire trouver et
  corriger. Ils sont annoncés comme tels, et leur correction est dans un bloc
  repliable.

Les séances 03 et 04 ne suivent pas encore cette règle.

## Progression

L'ordre des notions est contraignant. Chaque séance ne peut s'appuyer que sur ce
qui précède.

| Séance | Notions disponibles à partir de là                        |
| -----: | :-------------------------------------------------------- |
|     01 | Séquence, sélection, itération, mais dessinées uniquement  |
|     02 | Programmation par blocs, événements                        |
|     03 | Variables, types primitifs, affichage console              |
|     04 | Saisie clavier, programme complet de bout en bout          |
|     05 | Fonctions, paramètres, valeur de retour, portée            |
|     06 | Conditions, opérateurs logiques, `switch`, ternaire        |
|      — | Évaluation écrite (50 %), entre les séances 06 et 07       |
|     07 | Boucles                                                    |
|     08 | Tableaux à une dimension, `Arrays.toString`, `String[] args`. Lancement du mini-projet |
|     09 | Tableaux à deux dimensions, tableau en paramètre de fonction, `System.out.print` |
|     10 | Exceptions                                                 |
|     11 | `Random`, `nextInt`, graine, tri par sélection. Tri à bulles montré et lu, jamais écrit. Le tri rapide et la récursion, en _Pour aller plus loin_ seulement |
|     12 | Git, rendu du mini-projet, bilan du cours                  |
|      — | Oral (40 %), pendant la session d'examens                  |

Ce qui n'est **pas** au programme : les méthodes de `String` (`length()`,
`charAt()`, etc.), la boucle `for each`, le débogueur et les tests. Un exemple
ne les utilise pas.

Deux points qui surprennent et qui sont volontaires : **les fonctions arrivent
avant les conditions et les boucles**, selon l'ordre du cours Java
d'OpenClassrooms, et **il n'y a pas de pseudo-code** dans ce cours. On passe du
diagramme d'activité directement au Java.

Un **fil rouge** traverse les séances 04 à 08 : calculer la moyenne des notes
d'un groupe et dire qui a réussi. À chaque séance, il est repris avec l'outil du
jour et la version précédente est réécrite.

Le **mini-projet** prend le relais des séances 08 à 11 : un jeu guidé, _Code
secret_ (deviner une combinaison de quatre chiffres, sur le principe de _Bulls
and Cows_). Chaque séance ajoute une étape qui utilise la notion du jour. Le
nom _Mastermind_ est une marque : ne pas l'employer pour le projet.

Les **questionnaires** du mini-projet sont distribués en fin de séance (08 à
11) et rendus, remplis à la main, au début de la suivante. Ils ne demandent
jamais ce que fait une ligne précise : ils font raisonner sur un cas (_"que se
passe-t-il si la personne tape 9 ?"_) et revenir sur sa manière de travailler.
Les sources vivent dans `evaluations/questionnaire-NN/`, le PDF est publié
comme les autres évaluations et lié depuis la page de la séance.

## Avant de livrer

1. Les liens internes résolvent, et toute nouvelle page est dans `nav`.
2. `python3 check-presentations.py` ne signale rien.
3. `zensical serve` démarre et le site s'affiche.
4. Les exemples de code ont été exécutés et leurs sorties sont celles obtenues.
5. Aucun fichier d'esquisse ne subsiste pour une séance développée.

## Attribution

Chaque page porte, juste sous le titre :

```markdown
V. Guidoux, avec l'aide de Claude.

Ce travail est sous licence [CC BY-SA 4.0][licence].
```

avec, en fin de fichier :

```markdown
<!-- URLs -->

[licence]:
	https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md
```

Les cours et les outils dont ce dépôt s'inspire sont listés dans
`ATTRIBUTION.md`, selon la recommandation TASL de Creative Commons. Toute
nouvelle source y est ajoutée.

## Limites des outils distants

Les outils qui écrivent dans ce dépôt depuis une session Claude **ne peuvent
pas** écrire dans `.github/workflows/` ni dans `.devcontainer/`, ni supprimer de
fichier, ni lancer Git. Ces opérations restent manuelles : l'agent doit les
nommer explicitement plutôt que de les passer sous silence.
