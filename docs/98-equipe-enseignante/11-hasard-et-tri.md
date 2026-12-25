# Séance 11 - Hasard et tri

V. Guidoux, avec l'aide de Claude.

Ce travail est sous licence [CC BY-SA 4.0][licence].

Notes pour l'équipe enseignante. Le support de cours de cette séance est
[ici](../01-seances/11-hasard-et-tri/index.md).

## Ce que la séance doit produire

**Chaque personne sait tirer un entier au hasard en sachant quelle borne est
exclue, fixer une graine pour vérifier un programme, écrire le tri par
sélection, et dire ce qu'un passage garantit pour la sélection et les bulles.
Elle repart avec l'étape 4 du code secret, le jeu presque prêt à rendre, et
avec le dernier questionnaire.**

Si une seule chose reste : un tri se reconnaît à ce qu'un passage garantit.

## Pourquoi cette approche

| Choix                                                           | Raison                                                                                                                                                                                                                                                                                                                          |
| :-------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `Random` et `nextInt(1, 7)`                                     | Demande explicite. Deux bornes, la seconde exclue : la même convention que `i < values.length`, montrée par un comptage plutôt qu'énoncée                                                                                                                                                                                       |
| La graine `42`                                                  | Un programme au hasard ne se vérifie pas. Avec la graine, la page donne des sorties que chaque personne doit retrouver exactement : c'est la règle de l'étape 4                                                                                                                                                                 |
| Le générateur passé en paramètre                                | Créé dans `generateSecret`, il recommencerait sa suite à chaque appel. La théorie le montre avec deux codes identiques, sortie réelle                                                                                                                                                                                           |
| La sélection écrite en Java                                     | Demande explicite. Deux sous-buts nommés, chacun une fonction déjà proche de ce que les personnes savent faire (la plus petite note de la séance 08)                                                                                                                                                                            |
| Bulles montré, pas écrit ; tri rapide en _Pour aller plus loin_ | Demande explicite : _"que les personnes voient les autres tris aussi"_. Le tri rapide, avec son code récursif, a d'abord été prévu en classe, puis placé en _Pour aller plus loin_ (choix de V. Guidoux) : la récursion n'est pas au programme, et 35 minutes pour les deux tris prenaient le temps du code secret              |
| L'insertion n'est pas montrée                                   | Deux tris suffisent pour la comparaison ; l'insertion apparaît souvent spontanément au premier tour de tri à la main. Le dire si elle apparaît, sans la développer                                                                                                                                                              |
| `Arrays.sort` en fin de page et en partie 5 de l'étape 4        | Demande explicite (coda seulement). Il arrive après le tri écrit à la main, et il reproduit le bug des zéros : sa documentation répond, avec la version `fromIndex` / `toIndex`                                                                                                                                                 |
| De vraies cartes à jouer                                        | Reprend le matériel du cours de l'année passée (cartes françaises, main `7 3 5 2 8 4 6 9`). Le concret d'abord, puis l'image, puis le code : la progression _concreteness fading_ (Fyfe et al., 2014)                                                                                                                           |
| Une vidéo muette par tri, avec et sans texte                    | Demande explicite. La version avec texte est dans le support, la version sans texte dans les diapositives, commentée en classe. Voir _Les vidéos_ plus bas                                                                                                                                                                      |
| Le tri à la main avant de regarder                              | Une animation regardée passivement n'apprend presque rien ; ce qui compte est ce que les personnes font avec (Hundhausen et al., 2002 ; Naps et al., 2002). D'où les cartes en main, et une prédiction avant chaque vidéo                                                                                                       |
| Le bug des zéros, placé exprès                                  | Un exemple erroné, annoncé comme tel et guidé par une ligne de débogage : les novices n'en profitent que si l'erreur est signalée (Große et Renkl, 2007). Il apprend ce que `count` veut dire, et prépare la partie 5                                                                                                           |
| Onze paires Code / Cartes, une carte par groupe | Les cartes Cartes montrent toute la sortie, avec les marques du matériel de tri de l'année passée : hachurée si la carte a changé depuis la ligne précédente, bord vert et coche si elle est à sa place et que les passages déjà faits le garantissent. Six cartes et non huit, pour que la sortie la plus longue tienne sur une page en portrait. Un nombre pair de groupes, binômes et trinômes |

### Ce que dit la recherche

| Source                                 | Ce qu'elle établit                                                                                                                                                                | Ce qu'on en tire                                                                                                                                                              |
| :------------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Hundhausen, Douglas et Stasko (2002)   | Méta-étude : l'efficacité d'une visualisation d'algorithme dépend surtout de l'engagement des personnes, pas de la qualité graphique de l'animation                               | Prédire avant chaque vidéo, jouer le premier passage avec les cartes avant de regarder                                                                                        |
| Naps et al. (2002)                     | Propose une échelle d'engagement, de _ne rien regarder_ à _présenter_, et l'hypothèse que regarder seul apporte peu                                                               | Les vidéos ne sont jamais le premier contact avec un tri                                                                                                                      |
| Morrison, Margulieux et Guzdial (2015) | Des exemples travaillés où les sous-buts sont nommés améliorent la résolution de problèmes chez les novices                                                                       | Les deux commentaires de `sortBySelection`, présents dès la boucle dans `main`                                                                                                |
| Lister et al. (2004)                   | Beaucoup de novices échouent à tracer à la main un code court sur des tableaux, même après un premier cours                                                                       | L'activité en duo, et la question 4 du questionnaire, qui fait dérouler un tri                                                                                                |
| Danielsiek, Paul et Vahrenhold (2012)  | Recense des idées fausses sur des algorithmes de tri chez des personnes qui suivent déjà un cours d'algorithmique et de structures de données                                     | Le quiz _"après trois passages"_ et le débriefing sur ce qu'un passage garantit                                                                                               |
| Mayer (2021) ; Leahy et Sweller (2011) | Segmenter, signaler, garder le texte près de l'image ; une information animée disparaît et charge la mémoire de travail. Le principe de modalité préfère la parole au texte écrit | Vidéos découpées en passages, arrêts de 2 s. En classe, la version sans texte, commentée à voix haute ; à la maison, la phrase sous les cartes, et la pause toujours possible |

## Avant la séance

| Quoi                                  | Détail                                                                                                                                                                                                                                                |
| :------------------------------------ | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Les jeux de cartes                    | Huit cartes du 2 au 9 par binôme, d'une même couleur. Un jeu de 52 cartes fait quatre binômes : **cinq jeux** pour 18 binômes                                                                                                                         |
| Imprimer les cartes des paires        | [Le PDF des cartes](materiel/11-hasard-et-tri-cartes.pdf), **en couleur**, recto seul : les cartes Code en paysage, les cartes Cartes en portrait                                                                                                     |
| Imprimer les questionnaires           | [Le questionnaire 11](../00-organisation/questionnaire-11.pdf), 5 pages, un par personne, recto verso. Aussi en [grand format](../00-organisation/questionnaire-11-verdana-16.pdf) (Verdana 16, 9 pages)                                              |
| Ramasser les questionnaires 10        | Au début de la séance. Rendre les questionnaires 09 annotés                                                                                                                                                                                           |
| Exécuter l'étape 4 du code secret     | Avec la graine `42` et les saisies de la page : `1 1 3 4`, `3 4 1 3`, `2`, `1`, `1 2 6 3`, `0`. Chaque sortie de la page doit sortir à l'identique                                                                                                    |
| Tester des `countMisplaced` fausses   | Le contrôle `1 1 3 4` de la partie 1 doit annoncer 3 mal placés. Trois versions fausses fréquentes (compter chaque chiffre du code présent dans la proposition, compter toutes les paires, ne pas marquer les chiffres déjà pris) annoncent 4, 5 et 4 |
| Vérifier les vidéos sur le projecteur | Les vidéos sans texte de la présentation web, en plein écran. Le PDF de la présentation n'en montre que l'affiche                                                                                                                                     |
| Préparer la solution de l'étape 3     | Pour la reprise de 02:25 : la solution de la partie 2 de l'étape 3, prête à projeter                                                                                                                                                                  |

### Ce qu'il faut imprimer

Les cartes **Cartes** montrent de vraies cartes à jouer, hachurées en orange
ou cochées en vert : l'impression en couleur est nécessaire. La page de
solutions donne, pour chaque paire, les deux codes à trois chiffres et la
dernière ligne de la sortie.

Une carte par groupe, et un nombre pair de groupes : des binômes, et des
trinômes pour ajuster. Le nombre de trinômes est le reste de la division du
nombre de personnes par 4. Avec 36 personnes : 18 binômes, neuf paires. Avec
35 personnes : 13 binômes et 3 trinômes, 16 groupes, huit paires. Avec 34
personnes : 14 binômes et 2 trinômes. Avec 33 personnes : 15 binômes et 1
trinôme. Retirer des paires dans cet ordre : T06, T03, T11, T02, T10.
**Garder** T08 et T09 : leur confusion est le cœur du débriefing. Garder aussi
T01 et T04, T05 et T07 : elles ne diffèrent que d'une ligne. Au débriefing, ne
poser que les questions dont les paires sont en jeu.

## Rappel - Un code secret qui n'a rien de secret

Lancer la solution de l'étape 3, deux fois : le code est toujours `1 2 3 4`.
Demander comment un jeu de dés _"choisit"_ un nombre. Ne pas parler de tri
encore : le classement arrive avec la deuxième théorie.

## Théorie - Tirer au hasard

### Ce qu'il faut faire

- Lancer le dé trois fois en direct. Les sorties diffèrent de la page : c'est
  l'occasion de le dire.
- Faire prédire `counts[6]` avec `nextInt(1, 6)` avant d'exécuter, et écrire
  quelques prédictions au tableau.
- Montrer les deux codes identiques de la graine, puis le programme qui crée
  le générateur dans `generateSecret` : deux fois `3 4 1 3`.

### Ce qui rate habituellement

- `nextInt(1, 6)` pour un dé : la borne exclue n'est pas intuitive.
- `Random.nextInt(1, 7)`, sur le modèle de `IO.readln` : l'erreur _"non-static
  method"_ est dans le bloc replié de la page.
- Un `new Random()` dans une boucle ou dans une fonction appelée souvent.

## Théorie - Trier par sélection

### Ce qu'il faut faire

1. **Premier tour, sans consigne** : laisser trier, puis noter au tableau deux
   ou trois stratégies décrites par les binômes. L'insertion _"comme une main
   de cartes"_ revient souvent : la nommer, sans la développer.
2. **Deuxième tour, échanger seulement** : la sélection émerge presque
   toujours. Nommer les deux sous-buts, et les écrire au tableau ; ils restent
   jusqu'à la fin de la séance.
3. La vidéo sans texte, depuis la présentation web. La commenter, en faisant
   dire à la classe la phrase de chaque comparaison. Mettre en pause à la fin
   du passage 1.
4. Le code, étape par étape, en exécutant chaque programme.

### Ce qu'il ne faut pas faire

- Montrer le code avant le tri à la main.
- Passer sur la ligne `2 3 5 7...` répétée : le passage qui échange une carte
  avec elle-même est une question qui revient.

### Ce qui rate habituellement

- Confondre la place et la valeur : `minIndex = values[j]`. Le quiz de l'étape
  3 le cible.
- L'échange sans variable sauvegardée.
- `i < values.length` : un passage de trop, sans erreur. C'est la paire T04.

## Théorie - D'autres façons de trier

### Ce qu'il faut faire

- **Bulles** : faire jouer le premier passage par deux, avec la question
  _"quelle carte arrive au bout ?"_. Puis la vidéo, puis le code : il
  ressemble à la sélection. Le code ne se coupe pas : quatre paires de
  l'activité reposent dessus.
- Terminer sur le tableau des deux garanties, et sur `Arrays.sort`.

### Ce qui rate habituellement

- Croire qu'après deux passages, les deux plus petites sont à gauche : c'est
  la garantie de la sélection. Le quiz de l'étape 1 le cible.
- Croire que chaque carte ne bouge que d'une place par passage : vrai vers la
  gauche, faux vers la droite. Le même quiz le cible.

### Le tri rapide, en _Pour aller plus loin_

Le tri rapide, sa vidéo et son code récursif sont dans la section _Pour aller
plus loin_ de la troisième théorie, et en annexe de la présentation, après les
questions. Ils ne sont ni au déroulé, ni évalués. S'il reste du temps en fin
de séance, la vidéo sans texte se commente en cinq minutes : mettre en pause
après le premier partage, et demander ce qu'on sait maintenant. Ne pas faire
écrire de fonction récursive : la récursion n'est pas au programme.

## Les vidéos

Trois vidéos, une par tri (dont le tri rapide, en _Pour aller plus loin_), en
deux versions de même durée : avec une phrase sous les cartes (support), sans
phrase (présentation). Les deux versions gardent les indices, les marqueurs des
variables et les états des cartes.

- **Aucun son**, ni lecture automatique, ni boucle. Une description complète,
  générée depuis les mêmes événements que l'animation, est repliée sous chaque
  vidéo du support (WCAG 1.2.1).
- Un état n'est jamais porté par la couleur seule : carte en jeu = bord orange
  épais, rayures et carte soulevée ; carte à sa place = bord vert et coche ;
  pivot = double bord bleu.
- Les sources sont dans `materiel/11-hasard-et-tri/videos/`, avec la police
  Atkinson Hyperlegible ; `./generate-videos.sh` refait les vidéos (Manim dans
  Docker, puis ffmpeg). Les MP4 sont versionnés : le workflow GitHub n'a pas
  Manim. Les cartes des paires se vérifient avec
  `python3 materiel/11-hasard-et-tri/generer-cartes.py --verify`.

## Activité - Des tris en duo

### Déroulement

1. Former les groupes. Annoncer la main de six cartes : les cartes à jouer
   restent sur les tables, sans le 6 ni le 8. Distribuer une carte par groupe,
   face cachée, mélangées. Les groupes Code restent assis, les groupes Cartes
   circulent.
2. Recherche et vérification : 15 minutes. Chaque paire vérifie dès qu'elle se
   forme ; valider au fil de l'eau, après avoir posé à la paire sa question de
   contrôle (tableau ci-dessous). Les paires validées aident les autres sans
   donner la réponse.
3. Débriefing : 10 minutes, dans cet ordre : T08 et T09, le côté des coches,
   T05 et T07 ; le reste s'il reste du temps.

### Les paires

Toutes trient `{7, 3, 5, 2, 4, 9}`. Les numéros de ligne sont ceux de la
sortie, la ligne 1 étant la main de départ.

| Paire | Code                                                  | Lignes | Ce qu'elle fait remarquer                                                     | Question de contrôle                                   |
| :---- | :---------------------------------------------------- | -----: | :---------------------------------------------------------------------------- | :----------------------------------------------------- |
| T01   | Sélection                                             |      6 | La référence ; la ligne 3 répète la ligne 2 : le 3 était déjà à sa place      | Pourquoi la ligne 3 ne change-t-elle rien ?            |
| T02   | Sélection, échange qui écrase                         |      6 | Des 2 qui se multiplient, des cartes qui disparaissent ; une seule coche      | Quelle ligne du code fait apparaître le deuxième 2 ?   |
| T03   | Sélection, la plus grande au bout                     |      6 | La ligne 2 répète la ligne 1 : le 9 est déjà au bout. Coches à droite         | Pourquoi les coches arrivent-elles par la droite ?     |
| T04   | Sélection, `i < cards.length`                         |      7 | Comme T01, une ligne de plus                                                  | Quelle ligne du code donne la septième ligne ?         |
| T05   | Bulles                                                |      6 | Trié à la ligne 4, et pourtant deux lignes de plus                            | Pourquoi continuer alors que c'est trié ?              |
| T06   | Bulles, décroissant                                   |      6 | Le 2 part au bout dès le passage 1                                            | Quel signe a changé, et qu'est-ce que cela change ?    |
| T07   | Bulles, arrêt quand un passage n'échange rien         |      5 | Comme T05, mais tout est coché à la ligne 5, et la sortie s'arrête là         | Pourquoi tout est-il coché à la ligne 5 ?              |
| T08   | Bulles, de droite à gauche                            |      6 | La plus petite arrive devant, comme la sélection, mais les autres bougent     | Quelle comparaison amène le 2 devant ?                 |
| T09   | Sélection, échange à chaque carte plus petite trouvée |      6 | Forme des bulles, garantie de la sélection ; plus de cartes hachurées que T01 | Que compare la ligne 15 : des voisines, ou autre chose ? |
| T10   | Sélection, décroissant                                |      6 | La même structure que T01, un signe et des noms changés ; coches à gauche     | Pourquoi le 9 arrive-t-il devant ?                     |
| T11   | Sélection, boucle intérieure qui repart de 0          |      6 | Après le passage 1, le 2 recule d'une place à chaque passage : aucune coche   | Pourquoi le 2 ne reste-t-il pas devant ?               |

Les marques des cartes Cartes sont calculées, pas dessinées à la main : une
carte est hachurée si sa place a changé depuis la ligne précédente ; elle est
cochée si elle est dans la partie que les passages déjà faits garantissent (à
gauche ou à droite selon le code), à sa place dans le tableau trié, et qu'elle
n'en bouge plus. Une carte peut donc être à sa place sans coche : le 9 de T01
n'est coché qu'à la dernière ligne, le tri ne le sait pas avant. Un code bogué
ne finit pas trié : il ne reçoit que les coches justes, une seule pour T02
(le 2 de la place 0), aucune pour T11. C'est ce qui le trahit.

### Débriefing

Ce qu'il faut faire émerger :

- **Le côté des coches** dit ce qu'un passage garantit : une extrémité du
  tableau, gauche ou droite, avec la plus petite ou la plus grande selon
  l'ordre. Sélection et bulles peuvent faire l'un ou l'autre : T03 est une
  sélection rangée par la droite, T08 des bulles rangées par la gauche. Le côté
  ne dit donc pas quel tri c'est.
- **T01 et T04, T05 et T07** : les mêmes lignes, une de plus ou une de moins.
  On compte les lignes, et on cherche la boucle qui les explique. À la ligne 5,
  T05 et T07 ont les mêmes valeurs, mais T07 coche tout : son passage n'a rien
  échangé, il sait que c'est trié. T05 ne le sait pas, et refait un passage.
- **T02** : deux 2 dès la ligne 2, puis des cartes qui disparaissent.
- **T06 et T10** : décroissant, un signe changé (et, pour T10, des noms). Ce
  qu'un passage garantit change aussi : la plus grande devant, ou la plus
  petite au bout.
- **T09 et T08** : T09 a la forme des bulles (deux `for`, un `if`, un échange,
  sans `findMinIndex`), mais il compare la place `i` avec chaque carte
  suivante, pas des voisines. Il garantit ce que garantit la sélection : la
  plus petite restante devant, définitive. T08 garantit la même chose, et
  pourtant ce sont des bulles : il compare des voisines. La garantie dit ce que
  devient le tableau après chaque passage ; ce que le code compare dit quel
  tri c'est. Ni l'une ni l'autre ne se lit à la forme du code. T09 n'est pas un
  bug : le tableau finit trié. C'est la sélection telle qu'on l'écrit souvent
  de mémoire : elle échange dès qu'elle trouve plus petit au lieu de retenir
  la place, et fait 7 échanges au lieu de 3, autant que les bulles. On le voit
  aux cartes hachurées de ses lignes 2 et 3. À partir de la ligne 4, ses
  valeurs sont celles de T01.
- **T11** : aucune coche, jamais. Le code prétend ranger la gauche, mais rien
  n'y reste. C'est ce qui trahit le bug.

### Ce qui rate habituellement

- Associer par le côté des coches seulement : trois cartes croissantes de six
  lignes cochent par la gauche (T01, T08, T09). Demander de jouer le premier
  passage avec les cartes à jouer, et de comparer la ligne 2.
- Confondre T08 et T09 : tous deux mettent le 2 devant et le 7 en deuxième.
  Faire dérouler le premier passage : T08 compare des voisines, de droite à
  gauche ; T09 compare chaque carte avec la place `i`.

## Reprise de l'étape 3

Cinq minutes : la solution de la partie 2 projetée, et une ou deux réponses du
questionnaire 10. L'étape 4 part de cette solution : les personnes en retard la
copient, et le disent.

## Pendant l'étape 4 du code secret

Annoncer dès le début : la partie 4 peut se terminer à la maison, la partie 5
est facultative.

### Ce qui rate habituellement

- Une sortie différente de la page à la partie 1 : presque toujours un
  `countMisplaced` faux. La renvoyer à son étape 2, pas à l'étape 4.
- `new Random(42)` dans `playGame` : chaque partie a le même code. La théorie
  le montre ; renvoyer à la fin de son étape 4.
- `playGame` sans `return` dans un des cas : le compilateur le signale.
- Au bug des zéros, des corrections qui affichent les `count` **dernières**
  cases. Elles semblent marcher, puis perdent un score à la sixième partie
  gagnée : après le tri, les scores sont au bout du tableau, et
  `scores[count]` en écrase un. Avec des victoires en 7, 6, 5, 4, 3, 2 essais,
  on lit `Classement : 0 2 4 5 6 7`. Le faire constater à la personne plutôt
  que le lui dire. La solution de la page l'explique.
- La graine oubliée au moment du rendu.

### Ce qu'il ne faut pas donner tout de suite

- La correction du bug des zéros : d'abord la ligne de débogage de la partie
  4.3, et la question _"combien de cases trie ta fonction ?"_.
- La version `Arrays.sort(scores, 0, count)` : la documentation la donne.

### Montrer le bug en plénière

Vers 03:10, montrer le bug des zéros au projecteur, que les personnes en soient
là ou non : prédire, exécuter, afficher `Arrays.toString(scores)`. Cela ne
prend que cinq minutes, et ce que `count` veut dire ne doit pas rester à la
maison.

## Bilan et questionnaire

Dans les 10 dernières minutes :

1. Demander à main levée qui a terminé chaque partie de l'étape 4. Rappeler que
   c'est le jeu rendu en séance 12, **sans graine**.
2. Distribuer le questionnaire 11, et rappeler les mêmes consignes que pour les
   questionnaires précédents.
3. Rappeler que le PDF est en ligne, pour les personnes absentes, avec sa
   version grand format.

## Corriger les questionnaires

Un questionnaire est **validé** s'il est rendu au début de la séance 12 et si
chaque question a une réponse qui montre une réflexion. On ne note pas la
justesse.

| Question | Ce qui montre une réflexion                                                                                          | Ce qui n'en montre pas              |
| :------- | :------------------------------------------------------------------------------------------------------------------- | :---------------------------------- |
| 1        | `3 4 1 3`, puis `1 2 6 3`, puis les mêmes après la relance ; l'idée qu'on peut connaître les codes à l'avance        | _"Le même code"_ sans dire lesquels |
| 2        | Le 0 ne peut jamais être tapé : la partie est perdue d'avance. Sans graine, le bug n'arrive que quand un 0 sort      | _"Ça plante"_                       |
| 3        | `Classement : 3 5 7 0 0 0 0 0 0 0`, et le rôle de `count` : les cases remplies                                       | _"Ça affiche trop"_ sans détail     |
| 4        | `2 4 5 3`, puis `2 4 5 3`, `2 3 5 4`, `2 3 4 5` ; puis `Classement : 2 3 4 5`                                        | Seulement le résultat final         |
| 5        | La plus petite part au bout, à droite ; c'est une sélection à l'envers ; fin en ordre décroissant, `9 8 7 6 5 4 3 2` | Un nom de tri sans raison           |
| 6        | Une prédiction, ce qui a été vu, et le rôle de la ligne de débogage ou de la graine                                  | _"J'ai corrigé"_                    |
| 7        | Les cases cochées, et une description si une partie ne marche pas                                                    | Rien                                |
| 8        | Une question qu'on pourrait poser en classe                                                                          | _"Rien"_                            |
| 9        | Une réponse, même _"aucune"_                                                                                         | Vide                                |

Annoter brièvement, rendre les feuilles en séance 12 si possible. Relever deux
ou trois réponses à la question 8, anonymisées, et y répondre en début de
séance 12.

## Si la séance déborde

Ce qui se comprime, dans cet ordre :

1. Les deux erreurs repliées de la première théorie : elles se lisent.
2. La partie 5 du code secret, facultative.
3. La partie 4 du code secret, qui se termine à la maison, après la
   démonstration du bug en plénière.

Ce qui ne se comprime jamais :

- la borne exclue et la graine ;
- le tri par sélection écrit en Java, cartes en main d'abord ;
- le tri à bulles et son code, sur lequel reposent quatre paires ;
- l'activité en duo et son débriefing ;
- les parties 1 à 3 de l'étape 4 du code secret, en classe.

## Points ouverts

- Le tri rapide en _Pour aller plus loin_ : demander à main levée, au début de
  la séance 12, qui l'a lu, et noter si la vidéo a trouvé sa place en fin de
  séance.
- Les vidéos sont nouvelles : noter si la version sans texte se commente
  facilement, ou s'il faut la version avec texte en classe aussi.
- Le bug des zéros en plénière à 03:10 : vérifier que le temps suffit.

## Sources

- Danielsiek, H., Paul, W. et Vahrenhold, J. (2012). _Detecting and
  Understanding Students' Misconceptions Related to Algorithms and Data
  Structures_. Proceedings of the 43rd ACM Technical Symposium on Computer
  Science Education (SIGCSE '12), 21-26.
- Fyfe, E. R., McNeil, N. M., Son, J. Y. et Goldstone, R. L. (2014).
  _Concreteness Fading in Mathematics and Science Instruction: a Systematic
  Review_. Educational Psychology Review, 26(1), 9-25.
- Große, C. S. et Renkl, A. (2007). _Finding and Fixing Errors in Worked
  Examples: Can This Foster Learning Outcomes?_ Learning and Instruction,
  17(6), 612-634.
- Hundhausen, C. D., Douglas, S. A. et Stasko, J. T. (2002). _A Meta-Study of
  Algorithm Visualization Effectiveness_. Journal of Visual Languages and
  Computing, 13(3), 259-290.
- Leahy, W. et Sweller, J. (2011). _Cognitive Load Theory, Modality of
  Presentation and the Transient Information Effect_. Applied Cognitive
  Psychology, 25(6), 943-951.
- Lister, R. et al. (2004). _A Multi-National Study of Reading and Tracing
  Skills in Novice Programmers_. ITiCSE Working Group Reports, 119-150.
- Mayer, R. E. (2021). _Multimedia Learning_ (3e éd.). Cambridge University
  Press.
- Morrison, B. B., Margulieux, L. E. et Guzdial, M. (2015). _Subgoals, Context,
  and Worked Examples in Learning Computing Problem Solving_. Proceedings of the
  Eleventh Annual International Conference on International Computing Education
  Research (ICER '15), 21-29.
- Naps, T. L. et al. (2002). _Exploring the Role of Visualization and
  Engagement in Computer Science Education_. ITiCSE Working Group Reports,
  131-152.

<!-- URLs -->

[licence]:
	https://github.com/heig-vd-progim-course/heig-vd-progim1-course/blob/main/LICENSE.md
