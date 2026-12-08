#!/usr/bin/env python3
"""Cartes à imprimer pour l'activité de la séance 09, Des grilles en quatuor.

Chaque quatuor réunit un code, son diagramme d'activité, la sortie de ce code
et une carte Grille : toutes les étapes par lesquelles la grille passe, du
début à la fin, sur une seule page en portrait, avec une case colorée et une
icône pour chaque lecture (œil, bleu) et chaque écriture (crayon, orange).
Les icônes, les couleurs et leurs contrastes sont ceux des cartes Tableau de
la séance 08 : voir l'en-tête de
`materiel/08-tableaux-et-lancement-du-mini-projet/generer-cartes.py`.

Les cartes Code et Sortie sont en paysage, comme en séance 08. Les cartes
Diagramme et Grille sont en portrait : les boucles imbriquées font des
diagrammes hauts, et une grille par étape demande de la hauteur.

Six quatuors ont une ou deux boucles (B01 à B06), six n'en ont pas (B07 à
B12). Les diagrammes sont écrits en PlantUML dans `diagrammes/` ; ce script
produit leurs SVG à côté des sources, puis `cartes.html` et le PDF publié dans
`docs/98-equipe-enseignante/materiel/09-grilles-cartes.pdf`. La mise en page
et la coloration du code sont dans `materiel/cartes.py`.

    python3 materiel/09-tableaux-a-deux-dimensions/generer-cartes.py

Toute sortie et tout état de la grille écrits ici ont été obtenus en
exécutant le code avec le JDK 25 du cours, avec une version instrumentée qui
affiche la grille après chaque affectation : si vous modifiez un code,
réexécutez-le.

Chaque carte porte, en bas à droite, un code à trois chiffres tiré au hasard
(mais fixe d'une génération à l'autre) : ni un identifiant de quatuor, ni un
ordre, juste de quoi vérifier quelles cartes vont ensemble. La feuille de
solutions les réunit par quatuor.
"""

import html
import random
import sys
from dataclasses import dataclass, field
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent))

from cartes import (  # noqa: E402
    ROOT, card, diagram_body, document, grid_steps_body, highlight,
    one_per_page, one_per_page_portrait, output_body, render_plantuml,
    scale_svgs, write,
)

HTML_OUT = HERE / "cartes.html"
PDF_OUT = ROOT / "docs" / "98-equipe-enseignante" / "materiel" / "09-grilles-cartes.pdf"
DIAGRAMS = HERE / "diagrammes"

DECLARATION = "int[][] grid = {{1, 2, 3}, {4, 5, 6}};\n"
START = [[1, 2, 3], [4, 5, 6]]
CRASH = "Exception in thread \"main\"\njava.lang.\nArrayIndexOutOfBoundsException:\nIndex 2 out of bounds for length 2"

EYE = ('<svg viewBox="0 0 24 24"><path d="M12 6C5 6 1 12 1 12s4 6 11 6 11-6 11-6-4-6-11-6zm0 10a4 4 0 '
       '110-8 4 4 0 010 8z"/><circle cx="12" cy="12" r="2.2" fill="white"/></svg>')
PEN = ('<svg viewBox="0 0 24 24"><path d="M2 22l1.2-5.5L14.5 5.2l4.3 4.3L7.5 20.8 2 22z"/>'
       '<path d="M15.6 4.1l2.1-2.1a1.5 1.5 0 012.1 0l2.2 2.2a1.5 1.5 0 010 2.1l-2.1 2.1-4.3-4.3z"/></svg>')
ICONS = {"read": EYE, "write": PEN}


@dataclass
class Quatuor:
    id: str
    code: str
    output: str
    # Étapes : (étiquette, grille). La première est l'état de départ.
    steps: list
    # Une marque par étape : {(ligne, colonne): 'read' | 'write' | 'both'}.
    marks: list = field(default_factory=list)


def g(*rows):
    return [list(row) for row in rows]


# Tous les codes commencent par `int[][] grid = {{1, 2, 3}, {4, 5, 6}};`.
QUATUORS = [
    Quatuor(
        "B01",
        "for (int i = 0; i < grid.length; i++) {\n    for (int j = 0; j < grid[i].length; j++) {\n"
        "        grid[i][j] = grid[i][j] * 2;\n    }\n}\nSystem.out.println(grid[1][2]);",
        "12",
        [
            ("Début", START),
            ("i=0, j=0", g([2, 2, 3], [4, 5, 6])),
            ("i=0, j=1", g([2, 4, 3], [4, 5, 6])),
            ("i=0, j=2", g([2, 4, 6], [4, 5, 6])),
            ("i=1, j=0", g([2, 4, 6], [8, 5, 6])),
            ("i=1, j=1", g([2, 4, 6], [8, 10, 6])),
            ("i=1, j=2", g([2, 4, 6], [8, 10, 12])),
        ],
        [{}, {(0, 0): "both"}, {(0, 1): "both"}, {(0, 2): "both"},
         {(1, 0): "both"}, {(1, 1): "both"}, {(1, 2): "both"}],
    ),
    Quatuor(
        "B02",
        "for (int i = 1; i < grid.length; i++) {\n    for (int j = 0; j < grid[i].length; j++) {\n"
        "        grid[i][j] = grid[i][j] * 2;\n    }\n}\nSystem.out.println(grid[1][0]);",
        "8",
        [
            ("Début", START),
            ("i=1, j=0", g([1, 2, 3], [8, 5, 6])),
            ("i=1, j=1", g([1, 2, 3], [8, 10, 6])),
            ("i=1, j=2", g([1, 2, 3], [8, 10, 12])),
        ],
        [{}, {(1, 0): "both"}, {(1, 1): "both"}, {(1, 2): "both"}],
    ),
    Quatuor(
        "B03",
        "for (int j = 0; j < grid[0].length; j++) {\n    grid[1][j] = grid[0][j];\n}\nSystem.out.println(grid[1][0]);",
        "1",
        [
            ("Début", START),
            ("j=0", g([1, 2, 3], [1, 5, 6])),
            ("j=1", g([1, 2, 3], [1, 2, 6])),
            ("j=2", g([1, 2, 3], [1, 2, 3])),
        ],
        [{}, {(1, 0): "write", (0, 0): "read"}, {(1, 1): "write", (0, 1): "read"},
         {(1, 2): "write", (0, 2): "read"}],
    ),
    Quatuor(
        "B04",
        "for (int j = 0; j < grid.length; j++) {\n    grid[1][j] = grid[0][j];\n}\nSystem.out.println(grid[1][0]);",
        "1",
        [
            ("Début", START),
            ("j=0", g([1, 2, 3], [1, 5, 6])),
            ("j=1", g([1, 2, 3], [1, 2, 6])),
        ],
        [{}, {(1, 0): "write", (0, 0): "read"}, {(1, 1): "write", (0, 1): "read"}],
    ),
    Quatuor(
        "B05",
        "for (int j = 0; j < grid[0].length; j++) {\n    grid[1][j] = grid[0][j] + grid[1][j];\n}\n"
        "System.out.println(grid[1][2]);",
        "9",
        [
            ("Début", START),
            ("j=0", g([1, 2, 3], [5, 5, 6])),
            ("j=1", g([1, 2, 3], [5, 7, 6])),
            ("j=2", g([1, 2, 3], [5, 7, 9])),
        ],
        [{}, {(1, 0): "both", (0, 0): "read"}, {(1, 1): "both", (0, 1): "read"},
         {(1, 2): "both", (0, 2): "read"}],
    ),
    Quatuor(
        "B06",
        "for (int i = 0; i < grid[0].length; i++) {\n    for (int j = 0; j < grid[i].length; j++) {\n"
        "        grid[i][j] = 0;\n    }\n}\nSystem.out.println(grid[0][0]);",
        CRASH,
        [
            ("Début", START),
            ("i=0, j=0", g([0, 2, 3], [4, 5, 6])),
            ("i=0, j=1", g([0, 0, 3], [4, 5, 6])),
            ("i=0, j=2", g([0, 0, 0], [4, 5, 6])),
            ("i=1, j=0", g([0, 0, 0], [0, 5, 6])),
            ("i=1, j=1", g([0, 0, 0], [0, 0, 6])),
            ("i=1, j=2", g([0, 0, 0], [0, 0, 0])),
        ],
        [{}, {(0, 0): "write"}, {(0, 1): "write"}, {(0, 2): "write"},
         {(1, 0): "write"}, {(1, 1): "write"}, {(1, 2): "write"}],
    ),
    Quatuor(
        "B07", "grid[0][1] = grid[1][0];\nSystem.out.println(grid[0][1]);",
        "4",
        [("Début", START), ("Étape 1", g([1, 4, 3], [4, 5, 6]))],
        [{}, {(0, 1): "write", (1, 0): "read"}],
    ),
    Quatuor(
        "B08", "grid[1][0] = grid[0][1];\nSystem.out.println(grid[1][1]);",
        "5",
        [("Début", START), ("Étape 1", g([1, 2, 3], [2, 5, 6]))],
        [{}, {(1, 0): "write", (0, 1): "read"}],
    ),
    Quatuor(
        "B09", "int temp = grid[0][0];\ngrid[0][0] = grid[1][2];\ngrid[1][2] = temp;\nSystem.out.println(grid[0][0]);",
        "6",
        [
            ("Début", START),
            ("Étape 1", g([1, 2, 3], [4, 5, 6])),
            ("Étape 2", g([6, 2, 3], [4, 5, 6])),
            ("Étape 3", g([6, 2, 3], [4, 5, 1])),
        ],
        [{}, {(0, 0): "read"}, {(0, 0): "write", (1, 2): "read"}, {(1, 2): "write"}],
    ),
    Quatuor(
        "B10", "grid[0][0] = grid[1][2];\ngrid[1][2] = grid[0][0];\nSystem.out.println(grid[0][0]);",
        "6",
        [
            ("Début", START),
            ("Étape 1", g([6, 2, 3], [4, 5, 6])),
            ("Étape 2", g([6, 2, 3], [4, 5, 6])),
        ],
        [{}, {(0, 0): "write", (1, 2): "read"}, {(1, 2): "write", (0, 0): "read"}],
    ),
    Quatuor(
        "B11", "grid[1][2] = grid.length;\nSystem.out.println(grid[1][2]);",
        "2",
        [("Début", START), ("Étape 1", g([1, 2, 3], [4, 5, 2]))],
        [{}, {(1, 2): "write"}],
    ),
    Quatuor(
        "B12", "grid[1][2] = grid[0].length;\nSystem.out.println(grid[1][2]);",
        "3",
        [("Début", START), ("Étape 1", g([1, 2, 3], [4, 5, 3]))],
        [{}, {(1, 2): "write"}],
    ),
]

REMOVAL_ORDER = "B12, B11, B02, B01, B08, B07, B06, B05, B10, B09, B04, B03"

# Un code à trois chiffres par carte (12 quatuors x 4 cartes), tous distincts.
# Graine fixe : les codes ne changent pas d'une génération à l'autre, tant que
# le nombre de cartes ne change pas.
CODE_KINDS = ("code", "diagram", "output", "grid")
_codes_pool = random.Random("seance-09-cartes-quatuors").sample(range(100, 1000), len(QUATUORS) * len(CODE_KINDS))
CODES = {
    q.id: dict(zip(CODE_KINDS, _codes_pool[index * len(CODE_KINDS):(index + 1) * len(CODE_KINDS)]))
    for index, q in enumerate(QUATUORS)
}


def solutions_page():
    rows = []
    for q in QUATUORS:
        shown = "ArrayIndexOutOfBoundsException" if q.output == CRASH else q.output
        end = q.steps[-1][1]
        codes = CODES[q.id]
        codes_cell = (
            f"C {codes['code']} &middot; D {codes['diagram']} &middot; "
            f"S {codes['output']} &middot; G {codes['grid']}"
        )
        rows.append(
            f"<tr><td>{q.id}</td>"
            f'<td><pre class="mini">{highlight(q.code)}</pre></td>'
            f"<td><code>{html.escape(shown)}</code></td>"
            f"<td><code>{html.escape(str(end))}</code></td>"
            f"<td>{codes_cell}</td></tr>"
        )
    return f"""
<div class="page portrait solutions">
  <h1>Séance 09 - Des grilles en quatuor</h1>
  <p>Solutions des quatuors, pour l'équipe enseignante. Tous les codes
  commencent par <code>int[][] grid = {{{{1, 2, 3}}, {{4, 5, 6}}}};</code>. Les
  cartes Code et Sortie sont en paysage, les cartes Diagramme et Grille en
  portrait. Les cartes ne portent pas d'identifiant de quatuor, seulement un
  code à trois chiffres : C pour Code, D pour Diagramme, S pour Sortie, G pour
  Grille.</p>
  <p>Six quatuors ont une ou deux boucles (B01 à B06), six n'en ont pas (B07 à
  B12). Les paires se ressemblent exprès : B03 et B04 affichent tous deux 1,
  mais B04 s'arrête une colonne trop tôt ; B09 et B10 affichent tous deux 6,
  seul B09 échange vraiment les cases ; B07 et B08 inversent les deux indices ;
  B11 et B12 confondent <code>grid.length</code> et
  <code>grid[0].length</code>. B06 s'arrête avec une exception : sa carte
  Grille montre les étapes jusqu'à l'arrêt.</p>
  <p>Ordre de retrait si la salle compte moins de 48 personnes : {REMOVAL_ORDER}.
  Retirer les paires ensemble. Cet ordre garde autant de quatuors avec boucle
  que sans.</p>
  <table>
    <colgroup>
      <col class="col-quatuor"><col class="col-code"><col class="col-sortie">
      <col class="col-tableau"><col class="col-codes">
    </colgroup>
    <thead><tr><th>Quatuor</th><th>Code</th><th>Sortie</th><th>Grille à la fin</th><th>Codes</th></tr></thead>
    <tbody>{"".join(rows)}</tbody>
  </table>
</div>"""


EXTRA_CSS = """
.landscape > .card .code-small { font-size: 24pt; line-height: 1.3; }
.landscape > .card .console-small { font-size: 26pt; }

/* Grilles par étape, en portrait */
.grid-steps { display: flex; flex-direction: column; align-items: center; }
.grid-name { font-size: 20pt; margin: 0 0 4mm; align-self: flex-start; }
.grid-step-list { display: grid; gap: 5mm 12mm; }
.grid-steps-big .grid-step-list { grid-template-columns: 1fr; }
.grid-steps-medium .grid-step-list,
.grid-steps-small .grid-step-list { grid-template-columns: 1fr 1fr; }
.grid-step { margin: 0; }
.grid-step figcaption { font-size: 16pt; font-weight: bold; margin-bottom: 1.5mm; }
.array.grid .indices th { font-size: 11pt; color: #777; font-weight: normal; }
.array.grid th.row-index { font-size: 11pt; color: #777; font-weight: normal; padding-right: 2mm; }
.grid-steps-big .array.grid { font-size: 32pt; }
.grid-steps-big .array.grid td { width: 34mm; height: 24mm; }
.grid-steps-medium .array.grid { font-size: 26pt; }
.grid-steps-medium .array.grid td { width: 26mm; height: 21mm; }
.grid-steps-small .array.grid { font-size: 22pt; }
.grid-steps-small .array.grid td { width: 25mm; height: 18mm; }

/* Lecture (bleu) / écriture (orange), comme en séance 08 */
.array td { position: relative; }
.cell-icons { position: absolute; top: 0.8mm; right: 0.8mm; display: flex; flex-direction: column; align-items: center; gap: 0.5mm; }
.cell-icon { width: 4.5mm; height: 4.5mm; }
.cell-icons-stacked .cell-icon { width: 3.6mm; height: 3.6mm; }
.cell-icon svg { width: 100%; height: 100%; }
.icon-read svg { fill: #0B5FA5; }
.icon-write svg { fill: #B35900; }
.cell-read { background: #CFE7F8; }
.cell-write { background: #F8DCB4; }
.cell-both { background: #E6D9F2; }
.cell-read, .cell-write, .cell-both { -webkit-print-color-adjust: exact; print-color-adjust: exact; }

.solutions table { table-layout: fixed; }
.solutions .col-quatuor { width: 10%; }
.solutions .col-code { width: 30%; }
.solutions .col-sortie { width: 14%; }
.solutions .col-tableau { width: 16%; }
.solutions .col-codes { width: 30%; }
.solutions .mini { white-space: pre-wrap; word-break: break-word; font-size: 6.5pt; }
.solutions { font-size: 8.5pt; }
.solutions td { word-wrap: break-word; }
"""


def main():
    svgs = {q.id: render_plantuml(DIAGRAMS / f"{q.id.lower()}.puml") for q in QUATUORS}
    svgs = scale_svgs(svgs, 180, 240)
    codes = [
        card("code", q.id, f'<pre class="code code-small">{highlight(DECLARATION + q.code)}</pre>',
             footer_text=CODES[q.id]["code"])
        for q in QUATUORS
    ]
    diagrams = [
        card("diagram", q.id, diagram_body(svgs[q.id]), footer_text=CODES[q.id]["diagram"])
        for q in QUATUORS
    ]
    outputs = [
        card("output", q.id, output_body(q.output).replace('class="console"', 'class="console console-small"')
             if q.output == CRASH else output_body(q.output), footer_text=CODES[q.id]["output"])
        for q in QUATUORS
    ]
    grids = [
        card("grid", q.id, grid_steps_body("grid", q.steps, marks=q.marks, icons=ICONS),
             footer_text=CODES[q.id]["grid"])
        for q in QUATUORS
    ]
    pages = [solutions_page()]
    pages += one_per_page(codes)
    pages += one_per_page_portrait(diagrams)
    pages += one_per_page(outputs)
    pages += one_per_page_portrait(grids)
    write(document("Séance 09 - Cartes de l'activité", pages, EXTRA_CSS), HTML_OUT, PDF_OUT)


if __name__ == "__main__":
    main()
