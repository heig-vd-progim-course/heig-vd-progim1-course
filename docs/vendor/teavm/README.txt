Fichiers de TeaVM pour l'essai de code Java exécutable
=======================================================

Ces fichiers servent à la page docs/99-ressources/essai-java-executable.md,
via docs/javascripts/java-runner.js. Ils ne sont pas modifiés.

Origine
-------

Copiés le 8 décembre 2026 depuis https://teavm.org/playground/4/ :

- compiler.wasm               (4 858 640 octets)
- compiler.wasm-runtime.js    (17 549 octets)
- compile-classlib-teavm.bin  (211 542 octets)
- runtime-classlib-teavm.bin  (2 440 417 octets)

Cette version remplace celle de https://teavm.org/playground/3/, copiée le
18 novembre 2026. Celle-ci avait trois défauts que la nouvelle n'a plus :
getMessage() ne compilait pas, une division par zéro, un indice hors du
tableau ou un accès à null n'étaient pas des exceptions Java qu'un catch peut
rattraper, et l'optimiseur changeait le comportement de deux exemples du
support (séance 06 et atelier 10-04).

Le playground ne dit pas de quel commit de teavm-javac il est construit. Au
moment de la copie, le dernier commit était b89345ad74, « Switch to stable
TeaVM version », du 22 novembre 2026.

teavm.org n'envoie pas d'en-têtes CORS et bloque les téléchargements depuis
GitHub Actions : il faut donc les héberger avec le site.

Avant de changer de version, relancer sur les exemples du support la
comparaison avec le JDK 25 décrite dans AGENTS.md.

Licences
--------

- TeaVM et teavm-javac, d'Alexey Andreev : Apache License 2.0. Texte complet
  dans LICENSE.txt, mentions obligatoires dans NOTICE.txt.
- compiler.wasm et compile-classlib-teavm.bin contiennent des composants
  d'OpenJDK (le compilateur javac, compilé en bytecode puis en WebAssembly),
  sous GNU General Public License v2 avec Classpath Exception :
  https://openjdk.org/legal/gplv2+ce.html

Code source
-----------

- teavm-javac : https://github.com/konsoletyper/teavm-javac
- TeaVM : https://github.com/konsoletyper/teavm
- OpenJDK : https://github.com/openjdk/jdk
