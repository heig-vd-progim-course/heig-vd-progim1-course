# Séance 11 - Hasard et tri

V. Guidoux, avec l'aide de Claude.

Ce travail est sous licence [CC BY-SA 4.0][licence].

Notes pour l'équipe enseignante. Le support de cours de cette séance est
[ici](../01-seances/11-hasard-et-tri/index.md).

## Ce que la séance doit produire

**Chaque personne sait tirer un entier au hasard en sachant quelle borne est
exclue, fixer une graine pour vérifier un programme, écrire le tri par
sélection, et dire ce qu'un passage garantit pour la sélection, les bulles et
le tri rapide. Elle repart avec l'étape 4 du code secret, le jeu presque prêt à
rendre, et avec le dernier questionnaire.**

Si une seule chose reste : un tri se reconnaît à ce qu'un passage garantit.

## Pourquoi cette approche

| Choix                                                    | Raison                                                                                                                                                                                                                       |
| :------------------------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Random` et `nextInt(1, 7)`                               | Demande explicite. Deux bornes, la seconde exclue : la même convention que `i < values.length`, montrée par un comptage plutôt qu'énoncée                                                                                       |
| La graine `42`                                            | Un programme au hasard ne se vérifie pas. Avec la graine, la page donne des sorties que chaque personne doit retrouver exactement : c'est la règle de l'étape 4                                                                 |
| Le générateur passé en paramètre                          | Créé dans `generateSecret`, il recommencerait sa suite à chaque appel. La théorie le montre avec deux codes identiques, sortie réelle                                                                                          |
| La sélection écrite en Java                               | Demande explicite. Deux sous-buts nommés, chacun une fonction déjà proche de ce que les personnes savent faire (la plus petite note de la séance 08)                                                                          |
| Bulles et tri rapide montrés, pas écrits                  | Demande explicite : _"que les personnes voient les autres tris aussi"_. Le tri rapide est montré **avec son code**, à lire (choix de V. Guidoux ; voir les réserves plus bas)                                                     |
| L'insertion n'est pas montrée                             | Trois tris suffisent pour la comparaison ; l'insertion apparaît souvent spontanément au premier tour de tri à la main. Le dire si elle apparaît, sans la développer                                                            |
| `Arrays.sort` en fin de page et en partie 5 de l'étape 4  | Demande explicite (coda seulement). Il arrive après le tri écrit à la main, et il reproduit le bug des zéros : sa documentation répond, avec la version `fromIndex` / `toIndex`                                                 |
| De vraies cartes à jouer                                  | Reprend le matériel du cours de l'année passée (cartes françaises, main `7 3 5 2 8 4 6 9`). Le concret d'abord, puis l'image, puis le code : la progression _concreteness fading_ (Fyfe et al., 2014)                           |
| Une vidéo muette par tri, avec et sans texte              | Demande explicite. La version avec texte est dans le support, la version sans texte dans les diapositives, commentée en classe. Voir _Les vidéos_ plus bas                                                                    |
| Le tri à la main avant de regarder                        | Une animation regardée passivement n'apprend presque rien ; ce qui compte est ce que les personnes font avec (Hundhausen et al., 2002 ; Naps et al., 2002). D'où les cartes en main, et une prédiction avant chaque vidéo      |
| Le bug des zéros, placé exprès                            | Un exemple erroné, annoncé comme tel et guidé par une ligne de débogage : les novices n'en profitent que si l'erreur est signalée (Große et Renkl, 2007). Il apprend ce que `count` veut dire, et prépare la partie 5                                                                                         |
| Onze trios Code / Cartes / Fin                            | Le même format qu'en séance 10. 33 cartes pour 35 personnes : deux binômes partagent une carte                                                                                                                                |

### Ce que dit la recherche

| Source                                  | Ce qu'elle établit                                                                                                                                                    | Ce qu'on en tire                                                                                               |
| :-------------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------- |
| Hundhausen, Douglas et Stasko (2002)    | Méta-étude : l'efficacité d'une visualisation d'algorithme dépend surtout de l'engagement des personnes, pas de la qualité graphique de l'animation                       | Prédire avant chaque vidéo, jouer le premier passage avec les cartes avant de regarder                          |
| Naps et al. (2002)                      | Propose une échelle d'engagement, de _ne rien regarder_ à _présenter_, et l'hypothèse que regarder seul apporte peu                                                     | Les vidéos ne sont jamais le premier contact avec un tri                                                       |
| Morrison, Margulieux et Guzdial (2015)  | Des exemples travaillés où les sous-buts sont nommés améliorent la résolution de problèmes chez les novices                                                              | Les deux commentaires de `sortBySelection`, présents dès la boucle dans `main`                                 |
| Lister et al. (2004)                    | Beaucoup de novices échouent à tracer à la main un code court sur des tableaux, même après un premier cours                                                              | L'activité en trio, et la question 4 du questionnaire, qui fait dérouler un tri                                |
| Danielsiek, Paul et Vahrenhold (2012)   | Recense des idées fausses sur des algorithmes de tri chez des personnes qui suivent déjà un cours d'algorithmique et de structures de données                             | Le quiz _"après trois passages"_ et le débriefing sur ce qu'un passage garantit                                |
| Mayer (2021) ; Leahy et Sweller (2011)  | Segmenter, signaler, garder le texte près de l'image ; une information animée disparaît et charge la mémoire de travail. Le principe de modalité préfère la parole au texte écrit | Vidéos découpées en passages, arrêts de 2 s. En classe, la version sans texte, commentée à voix haute ; à la maison, la phrase sous les cartes, et la pause toujours possible |

## Avant la séance

| Quoi                                    | Détail                                                                                                                                                                                                                                     |
| :-------------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Les jeux de cartes                      | Huit cartes du 2 au 9 par binôme, d'une même couleur. Un jeu de 52 cartes fait quatre binômes : **cinq jeux** pour 18 binômes                                                                                                                |
| Imprimer les cartes des trios           | [Le PDF des cartes](materiel/11-hasard-et-tri-cartes.pdf), **en couleur**, recto seul, toutes en paysage                                                                                                                                      |
| Imprimer les questionnaires             | [Le questionnaire 11](../00-organisation/questionnaire-11.pdf), 5 pages, un par personne, recto verso. Aussi en [grand format](../00-organisation/questionnaire-11-verdana-16.pdf) (Verdana 16, 9 pages)                                    |
| Ramasser les questionnaires 10          | Au début de la séance. Rendre les questionnaires 09 annotés                                                                                                                                                                                  |
| Exécuter l'étape 4 du code secret       | Avec la graine `42` et les saisies de la page : `1 1 3 4`, `3 4 1 3`, `2`, `1`, `1 2 6 3`, `0`. Chaque sortie de la page doit sortir à l'identique                                                                                           |
| Tester des `countMisplaced` fausses     | Le contrôle `1 1 3 4` de la partie 1 doit annoncer 3 mal placés. Trois versions fausses fréquentes (compter chaque chiffre du code présent dans la proposition, compter toutes les paires, ne pas marquer les chiffres déjà pris) annoncent 4, 5 et 4 |
| Vérifier les vidéos sur le projecteur   | Les trois vidéos sans texte de la présentation web, en plein écran. Le PDF de la présentation n'en montre que l'affiche                                                                                                                       |
| Préparer la solution de l'étape 3       | Pour la reprise de 02:30 : la solution de la partie 2 de l'étape 3, prête à projeter                                                                                                                                                          |

### Ce qu'il faut imprimer

Les cartes **Cartes** montrent de vraies cartes à jouer : l'impression en
couleur est nécessaire. La page de solutions donne, pour chaque trio, les trois
codes à trois chiffres et la sortie complète.

Avec 35 personnes, deux binômes se forment autour d'une carte : choisir de
préférence des cartes Code. Avec moins de 33 personnes, retirer des trios en
commençant par T10, puis T06, puis T08. **Garder ensemble** T01 et T04, T05 et
T07 : leurs cartes Cartes sont identiques, c'est l'intérêt du débriefing.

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
- `i < values.length` : un passage de trop, sans erreur. C'est le trio T04.

## Théorie - D'autres façons de trier

### Ce qu'il faut faire

- **Bulles** : faire jouer le premier passage par deux, avec la question
  _"quelle carte arrive au bout ?"_. Puis la vidéo, puis le code, rapidement :
  il ressemble à la sélection.
- **Tri rapide** : les deux tas, à la main, puis la frontière. La vidéo sans
  texte se commente lentement : mettre en pause après le premier partage, et
  demander ce qu'on sait maintenant.
- Le code du tri rapide se **lit** : ce que fait `splitAroundPivot`, puis les
  deux appels de `sortByPivot` et pourquoi ils s'arrêtent. Ne pas faire écrire
  de fonction récursive.

### Ce qui rate habituellement

- Croire que les cartes à gauche du pivot sont triées entre elles. Le quiz de
  l'étape 2 le cible.
- Confondre `border` et `j` dans le partage. La vidéo nomme les deux
  marqueurs comme les variables.

### Réserve sur le tri rapide

La récursion n'est pas au programme, et n'a jamais été vue. Le code est montré
à la demande de V. Guidoux, malgré l'avis contraire de la revue pédagogique :
le risque est de perdre la moitié de la classe sur _"une fonction qui s'appelle
elle-même"_. Garde-fous en place : la page dit _"à lire, pas à écrire"_, aucune
question d'évaluation ne demande d'en écrire, et le débriefing porte sur ce
qu'un partage garantit, pas sur la récursion. **À observer** : si la lecture
du code coûte plus de 10 minutes, la couper (voir plus bas) et garder la
phrase, les cartes et la vidéo.

## Les vidéos

Trois vidéos, une par tri, en deux versions de même durée : avec une phrase
sous les cartes (support), sans phrase (présentation). Les deux versions
gardent les indices, les marqueurs des variables et les états des cartes.

- **Aucun son**, ni lecture automatique, ni boucle. Une description complète,
  générée depuis les mêmes événements que l'animation, est repliée sous chaque
  vidéo du support (WCAG 1.2.1).
- Un état n'est jamais porté par la couleur seule : carte en jeu = bord orange
  épais, rayures et carte soulevée ; carte à sa place = bord vert et coche ;
  pivot = double bord bleu.
- Les sources sont dans `materiel/11-hasard-et-tri/videos/`, avec la police
  Atkinson Hyperlegible ; `./generate-videos.sh` refait les vidéos (Manim dans
  Docker, puis ffmpeg). Les MP4 sont versionnés : le workflow GitHub n'a pas
  Manim. Les cartes des trios se vérifient avec
  `python3 materiel/11-hasard-et-tri/generer-cartes.py --verify`.

## Activité - Des tris en trio

### Déroulement

1. Distribuer une carte par personne, face cachée, mélangées. Former les deux
   binômes.
2. Recherche des trios : 12 minutes.
3. Vérification par trio, avec les codes de la page de solutions : 3 minutes.
4. Débriefing : 5 minutes.

### Les trios

| Trio | Code                                               | Lignes | Ce qu'il fait remarquer                                                      |
| :--- | :------------------------------------------------- | -----: | :--------------------------------------------------------------------------- |
| T01  | Sélection                                          |      8 | La référence ; la ligne 3 répète la ligne 2                                  |
| T02  | Sélection, échange qui écrase                      |      8 | Des 2 qui se multiplient, des cartes qui disparaissent                       |
| T03  | Sélection, la plus grande au bout                  |      8 | Le passage 1 ne change rien : le 9 est déjà au bout                          |
| T04  | Sélection, `i < cards.length`                      |      9 | Mêmes cartes Cartes que T01, une ligne de plus                               |
| T05  | Bulles                                             |      8 | Trié à la ligne 4, et pourtant quatre lignes de plus                         |
| T06  | Bulles, décroissant                                |      8 | Le 2 part au bout dès le passage 1                                           |
| T07  | Bulles, arrêt quand un passage n'échange rien      |      5 | Mêmes cartes Cartes que T05, et s'arrête tôt                                 |
| T08  | Bulles, de droite à gauche                         |      8 | La plus petite arrive devant, comme la sélection, mais les autres bougent   |
| T09  | Tri rapide                                         |      6 | Une ligne par partage, pas par passage                                       |
| T10  | Sélection, décroissant                             |      8 | La même structure que T01, un signe changé                                   |
| T11  | Sélection, boucle intérieure qui repart de 0       |      8 | Le 2 avance d'une place vers la droite à chaque passage : rien n'est définitif |

### Débriefing

Ce qu'il faut faire émerger :

- **T01 et T04, T05 et T07** : mêmes cartes Cartes. Un trio T01 qui a les
  Cartes de T04 est juste. Seule la carte Fin les distingue : on compte les
  lignes.
- **T02** : la carte Cartes suffit pour voir le bug : deux 2 dès le passage 1.
- **T06 et T10** : décroissant, un signe changé. Ce qu'un passage garantit
  change aussi : la plus grande devant, ou la plus petite au bout.
- **T09** : le tri rapide n'affiche pas un passage, mais un partage. Six lignes
  au lieu de huit. Sa carte Code affiche le tableau seul, sans le
  `Pivot 7 :` du support : le pivot n'est pas donné, il faut le retrouver.
  Garder T09 même si la lecture du code du tri rapide a été coupée, et donner
  alors sa carte Code à un binôme.
- **T11** : _"rien n'est jamais définitif"_. C'est le contraire de ce que
  garantit la sélection, et c'est ce qui trahit le bug.

### Ce qui rate habituellement

- Associer les cartes par la première ligne seulement. Demander : _"qu'est-ce
  qui est à sa place définitive après le passage 1 ?"_.
- Chercher la carte Fin par le dernier tableau : presque tous finissent triés.
  Il faut compter les lignes, et trouver celle où le tableau devient trié.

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

| Question | Ce qui montre une réflexion                                                                                                      | Ce qui n'en montre pas              |
| :------- | :------------------------------------------------------------------------------------------------------------------------------- | :---------------------------------- |
| 1        | `3 4 1 3`, puis `1 2 6 3`, puis les mêmes après la relance ; l'idée qu'on peut connaître les codes à l'avance                       | _"Le même code"_ sans dire lesquels |
| 2        | Le 0 ne peut jamais être tapé : la partie est perdue d'avance. Sans graine, le bug n'arrive que quand un 0 sort                     | _"Ça plante"_                       |
| 3        | `Classement : 3 5 7 0 0 0 0 0 0 0`, et le rôle de `count` : les cases remplies                                                    | _"Ça affiche trop"_ sans détail     |
| 4        | `2 4 5 3`, puis `2 4 5 3`, `2 3 5 4`, `2 3 4 5` ; puis `Classement : 2 3 4 5`                                                      | Seulement le résultat final         |
| 5        | La plus petite part au bout, à droite ; c'est une sélection à l'envers ; fin en ordre décroissant, `9 8 7 6 5 4 3 2`               | Un nom de tri sans raison           |
| 6        | Une prédiction, ce qui a été vu, et le rôle de la ligne de débogage ou de la graine                                                 | _"J'ai corrigé"_                    |
| 7        | Les cases cochées, et une description si une partie ne marche pas                                                                  | Rien                                |
| 8        | Une question qu'on pourrait poser en classe                                                                                        | _"Rien"_                            |
| 9        | Une réponse, même _"aucune"_                                                                                                       | Vide                                |

Annoter brièvement, rendre les feuilles en séance 12 si possible. Relever deux
ou trois réponses à la question 8, anonymisées, et y répondre en début de
séance 12.

## Si la séance déborde

Ce qui se comprime, dans cet ordre :

1. Les deux erreurs repliées de la première théorie : elles se lisent.
2. La lecture ligne à ligne du code du tri rapide : on garde la phrase, les
   cartes et la vidéo.
3. La partie 5 du code secret, facultative.
4. La partie 4 du code secret, qui se termine à la maison, après la
   démonstration du bug en plénière.

Ce qui ne se comprime jamais :

- la borne exclue et la graine ;
- le tri par sélection écrit en Java, cartes en main d'abord ;
- l'activité en trio et son débriefing ;
- les parties 1 à 3 de l'étape 4 du code secret, en classe.

## Points ouverts

- Le code du tri rapide, récursif : à observer, voir la réserve plus haut.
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
