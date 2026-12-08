#!/usr/bin/env python3
"""Cartes à imprimer pour l'activité de la séance 10, Des exceptions en trio.

Chaque trio réunit un code, son diagramme de séquence et la sortie de ce code.
Le code est un fichier `Main.java` entier, numéroté, suivi de ce que la
personne tape : les numéros de ligne d'une trace se retrouvent sur la carte.

Les diagrammes de séquence suivent la version réduite du support (une colonne
par fonction en cours, flèche pleine pour un appel, flèche pointillée pour une
valeur rendue, flèche rouge terminée par une croix pour une exception qui
remonte, cadre `try` avec le type de son `catch`). Ils sont écrits en
PlantUML dans `diagrammes/` ; ce script produit leurs SVG à côté des sources,
puis `cartes.html` et le PDF publié dans
`docs/98-equipe-enseignante/materiel/10-exceptions-cartes.pdf`. La mise en
page et la coloration du code sont dans `materiel/cartes.py`.

    python3 materiel/10-exceptions/generer-cartes.py

Sur les cartes Sortie, ce que la personne tape est en orange et en gras,
comme sur la carte Code.

Toute sortie écrite ici a été obtenue en exécutant le code avec le JDK 25 du
cours (25.0.5). Sur les cartes Sortie, les lignes internes de Java d'une trace
(`at java.base/...`) sont remplacées par `...` ; les lignes `at Main` sont
toutes là. Si vous modifiez un code, réexécutez-le.

Onze trios, 33 cartes, pour une classe de 35 personnes : deux personnes
travaillent en binôme sur une carte. Chaque carte porte, en bas à droite, un
code à trois chiffres tiré au hasard (mais fixe d'une génération à l'autre).
La feuille de solutions les réunit par trio.
"""

import html
import random
import re
import sys
from dataclasses import dataclass
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent))

from cartes import (  # noqa: E402
    ROOT, card, diagram_body, document, numbered_code_body, one_per_page,
    render_plantuml, scale_svgs, write,
)

HTML_OUT = HERE / "cartes.html"
PDF_OUT = ROOT / "docs" / "98-equipe-enseignante" / "materiel" / "10-exceptions-cartes.pdf"
DIAGRAMS = HERE / "diagrammes"


@dataclass
class Trio:
    id: str
    code: str
    typed: str
    output: str


TRIOS = [
    Trio(
        "T01",
        'public class Main {\n    public static double readGrade(String question) {\n        return Double.parseDouble(IO.readln(question));\n    }\n\n    public static void main(String[] args) {\n        double grade = readGrade("Note : ");\n        System.out.println("Acceptée : " + grade);\n    }\n}',
        'abc',
        'Note : abc\nException in thread "main" java.lang.NumberFormatException: For input string: "abc"\n    ...\n    at Main.readGrade(Main.java:3)\n    at Main.main(Main.java:7)',
    ),
    Trio(
        "T02",
        'public class Main {\n    public static double readGrade(String question) {\n        return Double.parseDouble(IO.readln(question));\n    }\n\n    public static void main(String[] args) {\n        try {\n            double grade = readGrade("Note : ");\n            System.out.println("Acceptée : " + grade);\n        } catch (ArithmeticException e) {\n            System.out.println("Erreur de calcul");\n        }\n    }\n}',
        'abc',
        'Note : abc\nException in thread "main" java.lang.NumberFormatException: For input string: "abc"\n    ...\n    at Main.readGrade(Main.java:3)\n    at Main.main(Main.java:8)',
    ),
    Trio(
        "T03",
        'public class Main {\n    public static double readGrade(String question) {\n        return Double.parseDouble(IO.readln(question));\n    }\n\n    public static void main(String[] args) {\n        try {\n            double grade = readGrade("Note : ");\n            System.out.println("Acceptée : " + grade);\n        } catch (NumberFormatException e) {\n            System.out.println("Pas une note : " + e.getMessage());\n        }\n    }\n}',
        'abc',
        'Note : abc\nPas une note : For input string: "abc"',
    ),
    Trio(
        "T04",
        'public class Main {\n    public static double readGrade(String question) {\n        double grade = 0;\n        boolean isValid = false;\n        while (!isValid) {\n            try {\n                grade = Double.parseDouble(IO.readln(question));\n                isValid = true;\n            } catch (NumberFormatException e) {\n                System.out.println("Pas une note : " + e.getMessage());\n            }\n        }\n        return grade;\n    }\n\n    public static void main(String[] args) {\n        double grade = readGrade("Note : ");\n        System.out.println("Acceptée : " + grade);\n    }\n}',
        'abc, puis 4.5',
        'Note : abc\nPas une note : For input string: "abc"\nNote : 4.5\nAcceptée : 4.5',
    ),
    Trio(
        "T05",
        'public class Main {\n    public static double readGrade(String question) {\n        return Double.parseDouble(IO.readln(question));\n    }\n\n    public static void main(String[] args) {\n        try {\n            double grade1 = readGrade("Note 1 : ");\n            double grade2 = readGrade("Note 2 : ");\n            System.out.println("Moyenne : " + ((grade1 + grade2) / 2));\n        } catch (NumberFormatException e) {\n            System.out.println("Pas une note : " + e.getMessage());\n        }\n    }\n}',
        '4, puis abc',
        'Note 1 : 4\nNote 2 : abc\nPas une note : For input string: "abc"',
    ),
    Trio(
        "T06",
        'public class Main {\n    public static void checkGrade(double grade) {\n        if ((grade < 1) || (grade > 6)) {\n            throw new IllegalArgumentException("Hors limites : " + grade);\n        }\n    }\n\n    public static void main(String[] args) {\n        try {\n            double grade = Double.parseDouble(IO.readln("Note : "));\n            checkGrade(grade);\n            System.out.println("Acceptée : " + grade);\n        } catch (IllegalArgumentException e) {\n            System.out.println(e.getMessage());\n        }\n    }\n}',
        '7',
        'Note : 7\nHors limites : 7.0',
    ),
    Trio(
        "T07",
        'public class Main {\n    public static boolean isValidGrade(double grade) {\n        return (grade >= 1) && (grade <= 6);\n    }\n\n    public static void main(String[] args) {\n        double grade = Double.parseDouble(IO.readln("Note : "));\n        if (isValidGrade(grade)) {\n            System.out.println("Acceptée : " + grade);\n        } else {\n            System.out.println("Hors limites : " + grade);\n        }\n    }\n}',
        '7',
        'Note : 7\nHors limites : 7.0',
    ),
    Trio(
        "T08",
        'public class Main {\n    public static void checkGrade(double grade) {\n        if ((grade < 1) || (grade > 6)) {\n            throw new IllegalArgumentException("Hors limites : " + grade);\n        }\n    }\n\n    public static double readGrade(String question) {\n        double grade = Double.parseDouble(IO.readln(question));\n        checkGrade(grade);\n        return grade;\n    }\n\n    public static void main(String[] args) {\n        try {\n            System.out.println("Acceptée : " + readGrade("Note : "));\n        } catch (NumberFormatException e) {\n            System.out.println("Pas une note : " + e.getMessage());\n        }\n    }\n}',
        '7',
        'Note : 7\nException in thread "main" java.lang.IllegalArgumentException: Hors limites : 7.0\n    at Main.checkGrade(Main.java:4)\n    at Main.readGrade(Main.java:10)\n    at Main.main(Main.java:16)',
    ),
    Trio(
        "T09",
        'public class Main {\n    public static void checkGrade(double grade) {\n        if ((grade < 1) || (grade > 6)) {\n            throw new IllegalArgumentException("Hors limites : " + grade);\n        }\n    }\n\n    public static double readGrade(String question) {\n        double grade = Double.parseDouble(IO.readln(question));\n        checkGrade(grade);\n        return grade;\n    }\n\n    public static void main(String[] args) {\n        try {\n            System.out.println("Acceptée : " + readGrade("Note : "));\n        } catch (Exception e) {\n            System.out.println("Pas une note");\n        }\n    }\n}',
        '7',
        'Note : 7\nPas une note',
    ),
    Trio(
        "T10",
        'public class Main {\n    public static int readDigit() {\n        int digit = Integer.parseInt(IO.readln("Chiffre : "));\n        if ((digit < 1) || (digit > 6)) {\n            throw new IllegalArgumentException("Pas entre 1 et 6 : " + digit);\n        }\n        return digit;\n    }\n\n    public static void main(String[] args) {\n        try {\n            System.out.println("Chiffre lu : " + readDigit());\n        } catch (NumberFormatException e) {\n            System.out.println("Pas un chiffre : " + e.getMessage());\n        } catch (IllegalArgumentException e) {\n            System.out.println(e.getMessage());\n        }\n    }\n}',
        '9',
        'Chiffre : 9\nPas entre 1 et 6 : 9',
    ),
    Trio(
        "T11",
        'public class Main {\n    public static int readDigit() {\n        int digit = Integer.parseInt(IO.readln("Chiffre : "));\n        if ((digit < 1) || (digit > 6)) {\n            throw new IllegalArgumentException("Pas entre 1 et 6 : " + digit);\n        }\n        return digit;\n    }\n\n    public static void main(String[] args) {\n        try {\n            System.out.println("Chiffre lu : " + readDigit());\n        } catch (NumberFormatException e) {\n            System.out.println("Pas un chiffre : " + e.getMessage());\n        } catch (IllegalArgumentException e) {\n            System.out.println(e.getMessage());\n        }\n    }\n}',
        'a',
        'Chiffre : a\nPas un chiffre : For input string: "a"',
    ),
]

REMOVAL_ORDER = "T03, T11, T10, T05, T04, T09, T08"

# Un code à trois chiffres par carte (11 trios x 3 cartes), tous distincts.
CODE_KINDS = ("code", "sequence", "output")
_codes_pool = random.Random("seance-10-cartes-trios").sample(range(100, 1000), len(TRIOS) * len(CODE_KINDS))
CODES = {
    t.id: dict(zip(CODE_KINDS, _codes_pool[index * len(CODE_KINDS):(index + 1) * len(CODE_KINDS)]))
    for index, t in enumerate(TRIOS)
}

# Zone utile d'une carte en paysage, en millimètres
WIDTH_MM = 262
HEIGHT_MM = 150
MONO_RATIO = 0.6  # largeur d'un caractère de DejaVu Sans Mono, en em
PT_TO_MM = 0.3528


def font_for(lines, max_pt, line_height=1.3, reserved_mm=0, width_mm=WIDTH_MM):
    """La plus grande taille qui fait tenir toutes les lignes, sans retour à la
    ligne : une ligne de code coupée en deux sur une carte se lit mal."""
    longest = max(len(line) for line in lines)
    by_width = width_mm / (longest * MONO_RATIO * PT_TO_MM)
    by_height = (HEIGHT_MM - reserved_mm) / (len(lines) * line_height * PT_TO_MM)
    return min(max_pt, by_width, by_height)


def code_card(t):
    lines = t.code.split("\n")
    width = len(str(len(lines))) + 2
    size = font_for([" " * width + line for line in lines], 24, reserved_mm=16)
    body = (
        '<div class="code-wrap">'
        + numbered_code_body(t.code, font_pt=size)
        + f'<p class="typed">On tape : <code>{html.escape(t.typed)}</code></p>'
        + "</div>"
    )
    return card("code", t.id, body, footer_text=CODES[t.id]["code"])


PROMPT = re.compile(r"^((?:Note(?: \d)?|Chiffre) : )(.*)$")


def console_with_input(t):
    """La sortie, avec ce que la personne tape en couleur et en gras.

    Les saisies de `typed` sont reprises dans l'ordre : une ligne d'invite
    (`Note : `, `Note 1 : `, `Chiffre : `) suivie de la saisie attendue.
    """
    pending = t.typed.split(", puis ")
    lines = []
    for line in t.output.split("\n"):
        match = PROMPT.match(line)
        if pending and match and match.group(2) == pending[0]:
            pending.pop(0)
            lines.append(html.escape(match.group(1))
                         + f'<span class="input">{html.escape(match.group(2))}</span>')
        else:
            lines.append(html.escape(line))
    if pending:
        sys.exit(f"{t.id} : saisie introuvable dans la sortie : {pending}")
    return "\n".join(lines)


def output_card(t):
    # Le cadre de la console a 8 mm de marge intérieure de chaque côté
    size = font_for(t.output.split("\n"), 26, line_height=1.2, width_mm=WIDTH_MM - 24)
    body = f'<pre class="console" style="font-size:{size:.1f}pt">{console_with_input(t)}</pre>'
    return card("output", t.id, body, footer_text=CODES[t.id]["output"])


def solutions_page():
    rows = []
    for t in TRIOS:
        codes = CODES[t.id]
        key_line = t.output.split("\n")[1]
        rows.append(
            f"<tr><td>{t.id}</td><td><code>{html.escape(t.typed)}</code></td>"
            f"<td><code>{html.escape(key_line)}</code></td>"
            f"<td>C {codes['code']} &middot; Q {codes['sequence']} &middot; S {codes['output']}</td></tr>"
        )
    return f"""
<div class="page portrait solutions">
  <h1>Séance 10 - Des exceptions en trio</h1>
  <p>Solutions des trios, pour l'équipe enseignante. Les cartes ne portent pas
  d'identifiant de trio, seulement un code à trois chiffres : C pour Code, Q
  pour séQuence, S pour Sortie. Toutes les cartes sont en paysage.</p>
  <p>Ce qui distingue les trios :</p>
  <ul>
    <li><b>T01 et T02</b> : la même trace, sauf la dernière ligne
    (<code>Main.java:7</code> ou <code>:8</code>). T02 a un <code>try</code>,
    mais son <code>catch</code> attend une <code>ArithmeticException</code>.</li>
    <li><b>T03</b> : le <code>catch</code> juste, dans <code>main</code>.</li>
    <li><b>T04 et T05</b> : <code>catch</code> dans <code>readGrade</code> avec
    une boucle, qui redemande, contre un <code>try</code> trop large dans
    <code>main</code>, qui perd la première note.</li>
    <li><b>T06 et T07</b> : <b>la même sortie</b>, <code>Hors limites : 7.0</code>.
    T06 lance une exception avec <code>throw</code>, T07 n'en lance aucune
    (un <code>if</code>). Leurs cartes Sortie sont interchangeables : seule la
    séquence les distingue.</li>
    <li><b>T08 et T09</b> : le même <code>throw</code>. T08 ne rattrape que
    <code>NumberFormatException</code> et s'arrête (trace à trois lignes
    <code>at</code>) ; T09 rattrape <code>Exception</code> et affiche un
    message faux, <code>Pas une note</code>, pour un 7.</li>
    <li><b>T10 et T11</b> : le même code. Avec <code>9</code>, l'exception
    naît dans <code>readDigit</code> (<code>throw</code>) ; avec
    <code>a</code>, dans <code>Integer.parseInt</code>.</li>
  </ul>
  <p>Avec 35 personnes, deux binômes partagent chacun une carte. Avec moins de
  33 personnes, retirer des trios dans cet ordre : {REMOVAL_ORDER}. Retirer les
  paires ensemble ; garder toujours T01, T02, T06 et T07.</p>
  <table>
    <colgroup><col class="col-trio"><col class="col-saisie"><col class="col-sortie"><col class="col-codes"></colgroup>
    <thead><tr><th>Trio</th><th>On tape</th><th>Deuxième ligne de la sortie</th><th>Codes</th></tr></thead>
    <tbody>{"".join(rows)}</tbody>
  </table>
</div>"""


EXTRA_CSS = """
.code-wrap { display: flex; flex-direction: column; align-items: flex-start; gap: 4mm; }
.code.numbered { line-height: 1.3; }
.typed { margin: 0; font-size: 20pt; padding: 2mm 5mm; background: #FFF4D6; border-left: 2mm solid #B35900;
  -webkit-print-color-adjust: exact; print-color-adjust: exact; }
.typed code { font-family: "DejaVu Sans Mono", monospace; font-weight: bold; color: #B35900; }
.console .input { color: #B35900; font-weight: bold; }
.landscape > .card .console { padding: 5mm 8mm; min-width: 0; line-height: 1.2; white-space: pre; }
.solutions { font-size: 9.5pt; }
.solutions ul { margin: 0 0 3mm; padding-left: 5mm; }
.solutions li { margin-bottom: 1.5mm; }
.solutions table { table-layout: fixed; }
.solutions .col-trio { width: 8%; }
.solutions .col-saisie { width: 16%; }
.solutions .col-sortie { width: 46%; }
.solutions .col-codes { width: 30%; }
.solutions td code { word-break: break-word; }
"""


def main():
    # Chaque diagramme à sa propre échelle : un diagramme haut (la boucle de
    # T04) ne doit pas rapetisser les autres jusqu'à l'illisible
    svgs = {}
    for t in TRIOS:
        svg = render_plantuml(DIAGRAMS / f"{t.id.lower()}.puml")
        svgs.update(scale_svgs({t.id: svg}, WIDTH_MM, HEIGHT_MM))
    codes = [code_card(t) for t in TRIOS]
    sequences = [
        card("sequence", t.id, diagram_body(svgs[t.id]), footer_text=CODES[t.id]["sequence"])
        for t in TRIOS
    ]
    outputs = [output_card(t) for t in TRIOS]
    pages = [solutions_page()]
    pages += one_per_page(codes)
    pages += one_per_page(sequences)
    pages += one_per_page(outputs)
    write(document("Séance 10 - Cartes de l'activité", pages, EXTRA_CSS), HTML_OUT, PDF_OUT)


if __name__ == "__main__":
    main()
