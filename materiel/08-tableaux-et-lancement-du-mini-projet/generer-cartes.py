#!/usr/bin/env python3
"""Cartes à imprimer pour l'activité de la séance 08, Des tableaux en quatuor.

Chaque quatuor réunit un code, son diagramme d'activité, la sortie de ce code
et une carte Tableau : toutes les étapes par lesquelles le tableau passe,
du début à la fin, avec une case colorée et une icône pour chaque lecture
(œil, bleu) et chaque écriture (crayon, orange). Les diagrammes sont écrits
en PlantUML dans `diagrammes/` ; ce script produit leurs SVG à côté des
sources, puis `cartes.html` et le PDF publié dans
`docs/98-equipe-enseignante/materiel/08-tableaux-cartes.pdf`. La mise en page
et la coloration du code sont dans `materiel/cartes.py`.

    python3 materiel/08-tableaux-et-lancement-du-mini-projet/generer-cartes.py

Toute sortie et tout état du tableau écrits ici ont été obtenus en exécutant
le code avec le JDK 25 du cours : si vous modifiez un code, réexécutez-le.

Chaque carte porte, en bas à droite, un code à trois chiffres tiré au hasard
(mais fixe d'une génération à l'autre) : ni un identifiant de quatuor, ni un
ordre, juste de quoi retrouver quelles cartes vont ensemble sans lire leur
contenu. La feuille de solutions les réunit par quatuor.

Couleurs et contraste (lecture/écriture) : bleu et orange plutôt que rouge et
vert, seule paire sûre pour le daltonisme parmi les choix courants. Chaque
couleur a été vérifiée au ratio de contraste WCAG (luminance relative) :
chiffres sur fond teinté à 4,6-4,9:1 (minimum requis 4,5:1, ou 3:1 pour nos
tailles de texte "larges"), icônes sur leur fond à 3,6-5,1:1 (minimum requis
3:1, règle 1.4.11, non-text contrast). La couleur ne porte jamais seule
l'information (règle 1.4.1) : l'icône est le signal, la couleur le renforce.
Une case lue ET écrite empile les deux icônes (œil au-dessus du crayon)
plutôt que de les poser côte à côte, pour qu'elles se lisent comme un seul
signal (Law of Proximity / Common Region, lawsofux.com) au lieu de deux
signes qui se disputent l'attention à côté du chiffre.
"""

import html
import random
import sys
from dataclasses import dataclass, field
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent))

from cartes import (  # noqa: E402
    ROOT, array_steps_body, card, diagram_body, document, highlight,
    output_body, render_plantuml, scale_svgs, one_per_page, write,
)

HTML_OUT = HERE / "cartes.html"
PDF_OUT = ROOT / "docs" / "98-equipe-enseignante" / "materiel" / "08-tableaux-cartes.pdf"
DIAGRAMS = HERE / "diagrammes"

DECLARATION = "int[] values = {3, 8, 2, 7, 5};\n"
CRASH = "Exception in thread \"main\"\njava.lang.\nArrayIndexOutOfBoundsException:\nIndex 5 out of bounds for length 5"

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
    # Étapes : (étiquette, valeurs). La première est l'état de départ.
    steps: list
    # Une marque par étape : {indice de case: 'read' | 'write' | 'both'}.
    # Seules les lignes qui lisent ou écrivent une case du tableau ont une
    # rangée : une déclaration comme `int i = 2;` n'en a pas besoin, mais
    # `int temp = values[0];` en a une (elle lit une case, sans en écrire).
    marks: list = field(default_factory=list)


# Tous les codes commencent par `int[] values = {3, 8, 2, 7, 5};`.
QUATUORS = [
    Quatuor(
        "A01", "for (int i = 0; i < values.length; i++) {\n    values[i] = values[i] * 2;\n}\nSystem.out.println(values[0]);",
        "6",
        [
            ("Début", [3, 8, 2, 7, 5]),
            ("Tour 1 (i=0)", [6, 8, 2, 7, 5]),
            ("Tour 2 (i=1)", [6, 16, 2, 7, 5]),
            ("Tour 3 (i=2)", [6, 16, 4, 7, 5]),
            ("Tour 4 (i=3)", [6, 16, 4, 14, 5]),
            ("Tour 5 (i=4)", [6, 16, 4, 14, 10]),
        ],
        [{}, {0: "both"}, {1: "both"}, {2: "both"}, {3: "both"}, {4: "both"}],
    ),
    Quatuor(
        "A02", "for (int i = 1; i < values.length; i++) {\n    values[i] = values[i] * 2;\n}\nSystem.out.println(values[0]);",
        "3",
        [
            ("Début", [3, 8, 2, 7, 5]),
            ("Tour 1 (i=1)", [3, 16, 2, 7, 5]),
            ("Tour 2 (i=2)", [3, 16, 4, 7, 5]),
            ("Tour 3 (i=3)", [3, 16, 4, 14, 5]),
            ("Tour 4 (i=4)", [3, 16, 4, 14, 10]),
        ],
        [{}, {1: "both"}, {2: "both"}, {3: "both"}, {4: "both"}],
    ),
    Quatuor(
        "A03", "for (int i = 0; i < values.length - 1; i++) {\n    values[i] = values[i + 1];\n}\nSystem.out.println(values[4]);",
        "5",
        [
            ("Début", [3, 8, 2, 7, 5]),
            ("Tour 1 (i=0)", [8, 8, 2, 7, 5]),
            ("Tour 2 (i=1)", [8, 2, 2, 7, 5]),
            ("Tour 3 (i=2)", [8, 2, 7, 7, 5]),
            ("Tour 4 (i=3)", [8, 2, 7, 5, 5]),
        ],
        [{}, {0: "write", 1: "read"}, {1: "write", 2: "read"}, {2: "write", 3: "read"}, {3: "write", 4: "read"}],
    ),
    Quatuor(
        "A04", "for (int i = 0; i < values.length; i++) {\n    values[i] = values[i + 1];\n}\nSystem.out.println(values[4]);",
        CRASH,
        [
            ("Début", [3, 8, 2, 7, 5]),
            ("Tour 1 (i=0)", [8, 8, 2, 7, 5]),
            ("Tour 2 (i=1)", [8, 2, 2, 7, 5]),
            ("Tour 3 (i=2)", [8, 2, 7, 7, 5]),
            ("Tour 4 (i=3)", [8, 2, 7, 5, 5]),
        ],
        [{}, {0: "write", 1: "read"}, {1: "write", 2: "read"}, {2: "write", 3: "read"}, {3: "write", 4: "read"}],
    ),
    Quatuor(
        "A05", "for (int i = values.length - 1; i > 0; i--) {\n    values[i] = values[i - 1];\n}\nSystem.out.println(values[0]);",
        "3",
        [
            ("Début", [3, 8, 2, 7, 5]),
            ("Tour 1 (i=4)", [3, 8, 2, 7, 7]),
            ("Tour 2 (i=3)", [3, 8, 2, 2, 7]),
            ("Tour 3 (i=2)", [3, 8, 8, 2, 7]),
            ("Tour 4 (i=1)", [3, 3, 8, 2, 7]),
        ],
        [{}, {4: "write", 3: "read"}, {3: "write", 2: "read"}, {2: "write", 1: "read"}, {1: "write", 0: "read"}],
    ),
    Quatuor(
        "A06", "for (int i = 1; i < values.length; i++) {\n    values[i] = values[i - 1];\n}\nSystem.out.println(values[0]);",
        "3",
        [
            ("Début", [3, 8, 2, 7, 5]),
            ("Tour 1 (i=1)", [3, 3, 2, 7, 5]),
            ("Tour 2 (i=2)", [3, 3, 3, 7, 5]),
            ("Tour 3 (i=3)", [3, 3, 3, 3, 5]),
            ("Tour 4 (i=4)", [3, 3, 3, 3, 3]),
        ],
        [{}, {1: "write", 0: "read"}, {2: "write", 1: "read"}, {3: "write", 2: "read"}, {4: "write", 3: "read"}],
    ),
    Quatuor(
        "A07", "values[1] = values[3];\nvalues[3] = values[1] + 1;\nSystem.out.println(values[3]);",
        "8",
        [
            ("Début", [3, 8, 2, 7, 5]),
            ("Étape 1", [3, 7, 2, 7, 5]),
            ("Étape 2", [3, 7, 2, 8, 5]),
        ],
        [{}, {1: "write", 3: "read"}, {3: "write", 1: "read"}],
    ),
    Quatuor(
        "A08", "values[3] = values[1] + 1;\nvalues[1] = values[3];\nSystem.out.println(values[3]);",
        "9",
        [
            ("Début", [3, 8, 2, 7, 5]),
            ("Étape 1", [3, 8, 2, 9, 5]),
            ("Étape 2", [3, 9, 2, 9, 5]),
        ],
        [{}, {3: "write", 1: "read"}, {1: "write", 3: "read"}],
    ),
    Quatuor(
        "A09", "int temp = values[0];\nvalues[0] = values[4];\nvalues[4] = temp;\nSystem.out.println(values[0]);",
        "5",
        [
            ("Début", [3, 8, 2, 7, 5]),
            ("Étape 1 (temp = values[0])", [3, 8, 2, 7, 5]),
            ("Étape 2", [5, 8, 2, 7, 5]),
            ("Étape 3", [5, 8, 2, 7, 3]),
        ],
        [{}, {0: "read"}, {0: "write", 4: "read"}, {4: "write"}],
    ),
    Quatuor(
        "A10", "values[0] = values[4];\nvalues[4] = values[0];\nSystem.out.println(values[0]);",
        "5",
        [
            ("Début", [3, 8, 2, 7, 5]),
            ("Étape 1", [5, 8, 2, 7, 5]),
            ("Étape 2", [5, 8, 2, 7, 5]),
        ],
        [{}, {0: "write", 4: "read"}, {4: "write", 0: "read"}],
    ),
    Quatuor(
        "A11", "int i = 2;\nvalues[i] = values[i + 1];\nSystem.out.println(values[i]);",
        "7",
        [
            ("Début", [3, 8, 2, 7, 5]),
            ("Étape 1", [3, 8, 7, 7, 5]),
        ],
        [{}, {2: "write", 3: "read"}],
    ),
    Quatuor(
        "A12", "int i = 2;\nvalues[i + 1] = values[i];\nSystem.out.println(values[i]);",
        "2",
        [
            ("Début", [3, 8, 2, 7, 5]),
            ("Étape 1", [3, 8, 2, 2, 5]),
        ],
        [{}, {3: "write", 2: "read"}],
    ),
]

REMOVAL_ORDER = "A12, A11, A02, A01, A08, A07, A06, A05, A10, A09, A04, A03"

# Un code à trois chiffres par carte (12 quatuors x 4 cartes), tous distincts.
# Graine fixe : les codes ne changent pas d'une génération à l'autre, tant que
# le nombre de cartes ne change pas.
CODE_KINDS = ("code", "diagram", "output", "array")
_codes_pool = random.Random("seance-08-cartes-quatuors").sample(range(100, 1000), len(QUATUORS) * len(CODE_KINDS))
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
            f"S {codes['output']} &middot; T {codes['array']}"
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
  <h1>Séance 08 - Des tableaux en quatuor</h1>
  <table>
    <colgroup>
      <col class="col-quatuor"><col class="col-code"><col class="col-sortie">
      <col class="col-tableau"><col class="col-codes">
    </colgroup>
    <thead><tr><th>Quatuor</th><th>Code</th><th>Sortie</th><th>Tableau à la fin</th><th>Codes</th></tr></thead>
    <tbody>{"".join(rows)}</tbody>
  </table>
</div>"""


EXTRA_CSS = """
.landscape > .card .code-small { font-size: 26pt; line-height: 1.3; }
.landscape > .card .console-small { font-size: 26pt; }
.landscape > .card .array-steps-2,
.landscape > .card .array-steps-3 { font-size: 30pt; }
.landscape > .card .array-steps-2 td,
.landscape > .card .array-steps-3 td { width: 30mm; height: 26mm; }
.landscape > .card .array-steps-4 { font-size: 25pt; }
.landscape > .card .array-steps-4 td { width: 28mm; height: 21mm; }
.landscape > .card .array-steps-5 { font-size: 21pt; }
.landscape > .card .array-steps-5 td { width: 26mm; height: 17mm; }
.landscape > .card .array-steps-6 { font-size: 18pt; }
.landscape > .card .array-steps-6 td { width: 24mm; height: 14mm; }
.array-steps .row-label { font-size: 0.6em; }
.array-steps .indices th { font-size: 0.5em; }
.array-steps caption { font-size: 0.7em; }

/* Lecture (bleu) / écriture (orange) : vérifié au ratio de contraste WCAG,
   voir le commentaire d'en-tête du fichier. */
.array td { position: relative; }
.cell-icons { position: absolute; top: 0.8mm; right: 0.8mm; display: flex; flex-direction: column; align-items: center; gap: 0.5mm; }
.cell-icon { width: 5mm; height: 5mm; }
.cell-icons-stacked .cell-icon { width: 4mm; height: 4mm; }
.cell-icon svg { width: 100%; height: 100%; }
.icon-read svg { fill: #0B5FA5; }
.icon-write svg { fill: #B35900; }
.cell-read { background: #CFE7F8; }
.cell-write { background: #F8DCB4; }
.cell-both { background: #E6D9F2; }

.solutions table { table-layout: fixed; }
.solutions .col-quatuor { width: 10%; }
.solutions .col-code { width: 28%; }
.solutions .col-sortie { width: 14%; }
.solutions .col-tableau { width: 16%; }
.solutions .col-codes { width: 32%; }
.solutions .mini { white-space: pre-wrap; word-break: break-word; }
.solutions td { word-wrap: break-word; }
"""


def main():
    svgs = {q.id: render_plantuml(DIAGRAMS / f"{q.id.lower()}.puml") for q in QUATUORS}
    svgs = scale_svgs(svgs, 262, 168)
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
    arrays = [
        card("array", q.id, array_steps_body("values", q.steps, marks=q.marks, icons=ICONS),
             footer_text=CODES[q.id]["array"])
        for q in QUATUORS
    ]
    pages = [solutions_page()]
    for group in (codes, diagrams, outputs, arrays):
        pages += one_per_page(group)
    write(document("Séance 08 - Cartes de l'activité", pages, EXTRA_CSS), HTML_OUT, PDF_OUT)


if __name__ == "__main__":
    main()
