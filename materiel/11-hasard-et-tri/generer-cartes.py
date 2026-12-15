#!/usr/bin/env python3
"""Cartes à imprimer pour l'activité de la séance 11, Des tris en trio.

Chaque trio réunit trois cartes qui décrivent le même programme : il trie la
main {7, 3, 5, 2, 8, 4, 6, 9} et affiche le tableau au départ, puis après
chaque passage (après chaque partage, pour le tri rapide).

- Code : le fichier `Main.java` entier, numéroté.
- Cartes : les lignes 2 et 3 de la sortie, dessinées avec de vraies cartes à
  jouer, sans marque d'état pour ne pas donner l'algorithme.
- Fin : la sortie à partir de sa ligne 4, numérotée.

Les images des cartes viennent de vector-playing-cards (domaine public), comme
le matériel de tri du cours de l'année passée. La mise en page et la coloration
du code sont dans `materiel/cartes.py`.

    python3 materiel/11-hasard-et-tri/generer-cartes.py

Toute sortie écrite ici a été obtenue en exécutant le code avec le JDK 25 du
cours (25.0.5). Si vous modifiez un code, vérifiez toutes les sorties :

    python3 materiel/11-hasard-et-tri/generer-cartes.py --verify

exécute chaque code dans l'image Docker `eclipse-temurin:25-jdk` et compare sa
sortie à celle écrite ici, sans produire de PDF.

Onze trios, 33 cartes, pour une classe de 35 personnes. Chaque carte porte, en
bas à droite, un code à trois chiffres tiré au hasard (mais fixe d'une
génération à l'autre). La feuille de solutions les réunit par trio.
"""

import html
import random
import subprocess
import sys
import tempfile
from dataclasses import dataclass
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent))

from cartes import ROOT, card, document, numbered_code_body, one_per_page, write  # noqa: E402

HTML_OUT = HERE / "cartes.html"
PDF_OUT = ROOT / "docs" / "98-equipe-enseignante" / "materiel" / "11-hasard-et-tri-cartes.pdf"
IMAGES = HERE / "images"


@dataclass
class Trio:
    id: str
    description: str
    code: str
    output: str


TRIOS = [
    Trio(
        'T01',
        'Sélection',
        'import java.util.Arrays;\n\npublic class Main {\n    public static int findMinIndex(int[] values, int start) {\n        int minIndex = start;\n        for (int j = start + 1; j < values.length; j++) {\n            if (values[j] < values[minIndex]) {\n                minIndex = j;\n            }\n        }\n        return minIndex;\n    }\n\n    public static void swapValues(int[] values, int i, int j) {\n        int saved = values[i];\n        values[i] = values[j];\n        values[j] = saved;\n    }\n\n    public static void main(String[] args) {\n        int[] cards = {7, 3, 5, 2, 8, 4, 6, 9};\n        System.out.println(Arrays.toString(cards));\n        for (int i = 0; i < cards.length - 1; i++) {\n            int minIndex = findMinIndex(cards, i);\n            swapValues(cards, i, minIndex);\n            System.out.println(Arrays.toString(cards));\n        }\n    }\n}',
        '[7, 3, 5, 2, 8, 4, 6, 9]\n[2, 3, 5, 7, 8, 4, 6, 9]\n[2, 3, 5, 7, 8, 4, 6, 9]\n[2, 3, 4, 7, 8, 5, 6, 9]\n[2, 3, 4, 5, 8, 7, 6, 9]\n[2, 3, 4, 5, 6, 7, 8, 9]\n[2, 3, 4, 5, 6, 7, 8, 9]\n[2, 3, 4, 5, 6, 7, 8, 9]',
    ),
    Trio(
        'T02',
        'Sélection, échange qui écrase',
        'import java.util.Arrays;\n\npublic class Main {\n    public static int findMinIndex(int[] values, int start) {\n        int minIndex = start;\n        for (int j = start + 1; j < values.length; j++) {\n            if (values[j] < values[minIndex]) {\n                minIndex = j;\n            }\n        }\n        return minIndex;\n    }\n\n    public static void swapValues(int[] values, int i, int j) {\n        values[i] = values[j];\n        values[j] = values[i];\n    }\n\n    public static void main(String[] args) {\n        int[] cards = {7, 3, 5, 2, 8, 4, 6, 9};\n        System.out.println(Arrays.toString(cards));\n        for (int i = 0; i < cards.length - 1; i++) {\n            int minIndex = findMinIndex(cards, i);\n            swapValues(cards, i, minIndex);\n            System.out.println(Arrays.toString(cards));\n        }\n    }\n}',
        '[7, 3, 5, 2, 8, 4, 6, 9]\n[2, 3, 5, 2, 8, 4, 6, 9]\n[2, 2, 5, 2, 8, 4, 6, 9]\n[2, 2, 2, 2, 8, 4, 6, 9]\n[2, 2, 2, 2, 8, 4, 6, 9]\n[2, 2, 2, 2, 4, 4, 6, 9]\n[2, 2, 2, 2, 4, 4, 6, 9]\n[2, 2, 2, 2, 4, 4, 6, 9]',
    ),
    Trio(
        'T03',
        'Sélection, la plus grande au bout',
        'import java.util.Arrays;\n\npublic class Main {\n    public static int findMaxIndex(int[] values, int last) {\n        int maxIndex = 0;\n        for (int j = 1; j <= last; j++) {\n            if (values[j] > values[maxIndex]) {\n                maxIndex = j;\n            }\n        }\n        return maxIndex;\n    }\n\n    public static void swapValues(int[] values, int i, int j) {\n        int saved = values[i];\n        values[i] = values[j];\n        values[j] = saved;\n    }\n\n    public static void main(String[] args) {\n        int[] cards = {7, 3, 5, 2, 8, 4, 6, 9};\n        System.out.println(Arrays.toString(cards));\n        for (int last = cards.length - 1; last > 0; last--) {\n            int maxIndex = findMaxIndex(cards, last);\n            swapValues(cards, last, maxIndex);\n            System.out.println(Arrays.toString(cards));\n        }\n    }\n}',
        '[7, 3, 5, 2, 8, 4, 6, 9]\n[7, 3, 5, 2, 8, 4, 6, 9]\n[7, 3, 5, 2, 6, 4, 8, 9]\n[4, 3, 5, 2, 6, 7, 8, 9]\n[4, 3, 5, 2, 6, 7, 8, 9]\n[4, 3, 2, 5, 6, 7, 8, 9]\n[2, 3, 4, 5, 6, 7, 8, 9]\n[2, 3, 4, 5, 6, 7, 8, 9]',
    ),
    Trio(
        'T04',
        'Sélection, i < cards.length',
        'import java.util.Arrays;\n\npublic class Main {\n    public static int findMinIndex(int[] values, int start) {\n        int minIndex = start;\n        for (int j = start + 1; j < values.length; j++) {\n            if (values[j] < values[minIndex]) {\n                minIndex = j;\n            }\n        }\n        return minIndex;\n    }\n\n    public static void swapValues(int[] values, int i, int j) {\n        int saved = values[i];\n        values[i] = values[j];\n        values[j] = saved;\n    }\n\n    public static void main(String[] args) {\n        int[] cards = {7, 3, 5, 2, 8, 4, 6, 9};\n        System.out.println(Arrays.toString(cards));\n        for (int i = 0; i < cards.length; i++) {\n            int minIndex = findMinIndex(cards, i);\n            swapValues(cards, i, minIndex);\n            System.out.println(Arrays.toString(cards));\n        }\n    }\n}',
        '[7, 3, 5, 2, 8, 4, 6, 9]\n[2, 3, 5, 7, 8, 4, 6, 9]\n[2, 3, 5, 7, 8, 4, 6, 9]\n[2, 3, 4, 7, 8, 5, 6, 9]\n[2, 3, 4, 5, 8, 7, 6, 9]\n[2, 3, 4, 5, 6, 7, 8, 9]\n[2, 3, 4, 5, 6, 7, 8, 9]\n[2, 3, 4, 5, 6, 7, 8, 9]\n[2, 3, 4, 5, 6, 7, 8, 9]',
    ),
    Trio(
        'T05',
        'Bulles',
        'import java.util.Arrays;\n\npublic class Main {\n    public static void swapValues(int[] values, int i, int j) {\n        int saved = values[i];\n        values[i] = values[j];\n        values[j] = saved;\n    }\n\n    public static void main(String[] args) {\n        int[] cards = {7, 3, 5, 2, 8, 4, 6, 9};\n        System.out.println(Arrays.toString(cards));\n        for (int i = 0; i < cards.length - 1; i++) {\n            for (int j = 0; j < (cards.length - 1) - i; j++) {\n                if (cards[j] > cards[j + 1]) {\n                    swapValues(cards, j, j + 1);\n                }\n            }\n            System.out.println(Arrays.toString(cards));\n        }\n    }\n}',
        '[7, 3, 5, 2, 8, 4, 6, 9]\n[3, 5, 2, 7, 4, 6, 8, 9]\n[3, 2, 5, 4, 6, 7, 8, 9]\n[2, 3, 4, 5, 6, 7, 8, 9]\n[2, 3, 4, 5, 6, 7, 8, 9]\n[2, 3, 4, 5, 6, 7, 8, 9]\n[2, 3, 4, 5, 6, 7, 8, 9]\n[2, 3, 4, 5, 6, 7, 8, 9]',
    ),
    Trio(
        'T06',
        'Bulles, décroissant',
        'import java.util.Arrays;\n\npublic class Main {\n    public static void swapValues(int[] values, int i, int j) {\n        int saved = values[i];\n        values[i] = values[j];\n        values[j] = saved;\n    }\n\n    public static void main(String[] args) {\n        int[] cards = {7, 3, 5, 2, 8, 4, 6, 9};\n        System.out.println(Arrays.toString(cards));\n        for (int i = 0; i < cards.length - 1; i++) {\n            for (int j = 0; j < (cards.length - 1) - i; j++) {\n                if (cards[j] < cards[j + 1]) {\n                    swapValues(cards, j, j + 1);\n                }\n            }\n            System.out.println(Arrays.toString(cards));\n        }\n    }\n}',
        '[7, 3, 5, 2, 8, 4, 6, 9]\n[7, 5, 3, 8, 4, 6, 9, 2]\n[7, 5, 8, 4, 6, 9, 3, 2]\n[7, 8, 5, 6, 9, 4, 3, 2]\n[8, 7, 6, 9, 5, 4, 3, 2]\n[8, 7, 9, 6, 5, 4, 3, 2]\n[8, 9, 7, 6, 5, 4, 3, 2]\n[9, 8, 7, 6, 5, 4, 3, 2]',
    ),
    Trio(
        'T07',
        "Bulles, arrêt quand un passage n'échange rien",
        'import java.util.Arrays;\n\npublic class Main {\n    public static void swapValues(int[] values, int i, int j) {\n        int saved = values[i];\n        values[i] = values[j];\n        values[j] = saved;\n    }\n\n    public static void main(String[] args) {\n        int[] cards = {7, 3, 5, 2, 8, 4, 6, 9};\n        System.out.println(Arrays.toString(cards));\n        boolean hasSwapped = true;\n        int last = cards.length - 1;\n        while (hasSwapped) {\n            hasSwapped = false;\n            for (int j = 0; j < last; j++) {\n                if (cards[j] > cards[j + 1]) {\n                    swapValues(cards, j, j + 1);\n                    hasSwapped = true;\n                }\n            }\n            last--;\n            System.out.println(Arrays.toString(cards));\n        }\n    }\n}',
        '[7, 3, 5, 2, 8, 4, 6, 9]\n[3, 5, 2, 7, 4, 6, 8, 9]\n[3, 2, 5, 4, 6, 7, 8, 9]\n[2, 3, 4, 5, 6, 7, 8, 9]\n[2, 3, 4, 5, 6, 7, 8, 9]',
    ),
    Trio(
        'T08',
        'Bulles, de droite à gauche',
        'import java.util.Arrays;\n\npublic class Main {\n    public static void swapValues(int[] values, int i, int j) {\n        int saved = values[i];\n        values[i] = values[j];\n        values[j] = saved;\n    }\n\n    public static void main(String[] args) {\n        int[] cards = {7, 3, 5, 2, 8, 4, 6, 9};\n        System.out.println(Arrays.toString(cards));\n        for (int i = 0; i < cards.length - 1; i++) {\n            for (int j = cards.length - 1; j > i; j--) {\n                if (cards[j - 1] > cards[j]) {\n                    swapValues(cards, j - 1, j);\n                }\n            }\n            System.out.println(Arrays.toString(cards));\n        }\n    }\n}',
        '[7, 3, 5, 2, 8, 4, 6, 9]\n[2, 7, 3, 5, 4, 8, 6, 9]\n[2, 3, 7, 4, 5, 6, 8, 9]\n[2, 3, 4, 7, 5, 6, 8, 9]\n[2, 3, 4, 5, 7, 6, 8, 9]\n[2, 3, 4, 5, 6, 7, 8, 9]\n[2, 3, 4, 5, 6, 7, 8, 9]\n[2, 3, 4, 5, 6, 7, 8, 9]',
    ),
    Trio(
        'T09',
        'Tri rapide',
        'import java.util.Arrays;\n\npublic class Main {\n    public static void swapValues(int[] values, int i, int j) {\n        int saved = values[i];\n        values[i] = values[j];\n        values[j] = saved;\n    }\n\n    public static int splitAroundPivot(int[] values, int start, int end) {\n        int pivot = values[start];\n        int border = start;\n        for (int j = start + 1; j < end; j++) {\n            if (values[j] < pivot) {\n                border++;\n                swapValues(values, border, j);\n            }\n        }\n        swapValues(values, start, border);\n        return border;\n    }\n\n    public static void sortByPivot(int[] values, int start, int end) {\n        if ((end - start) > 1) {\n            int pivotIndex = splitAroundPivot(values, start, end);\n            System.out.println(Arrays.toString(values));\n            sortByPivot(values, start, pivotIndex);\n            sortByPivot(values, pivotIndex + 1, end);\n        }\n    }\n\n    public static void main(String[] args) {\n        int[] cards = {7, 3, 5, 2, 8, 4, 6, 9};\n        System.out.println(Arrays.toString(cards));\n        sortByPivot(cards, 0, cards.length);\n    }\n}',
        '[7, 3, 5, 2, 8, 4, 6, 9]\n[6, 3, 5, 2, 4, 7, 8, 9]\n[4, 3, 5, 2, 6, 7, 8, 9]\n[2, 3, 4, 5, 6, 7, 8, 9]\n[2, 3, 4, 5, 6, 7, 8, 9]\n[2, 3, 4, 5, 6, 7, 8, 9]',
    ),
    Trio(
        'T10',
        'Sélection, décroissant',
        'import java.util.Arrays;\n\npublic class Main {\n    public static int findMaxIndex(int[] values, int start) {\n        int maxIndex = start;\n        for (int j = start + 1; j < values.length; j++) {\n            if (values[j] > values[maxIndex]) {\n                maxIndex = j;\n            }\n        }\n        return maxIndex;\n    }\n\n    public static void swapValues(int[] values, int i, int j) {\n        int saved = values[i];\n        values[i] = values[j];\n        values[j] = saved;\n    }\n\n    public static void main(String[] args) {\n        int[] cards = {7, 3, 5, 2, 8, 4, 6, 9};\n        System.out.println(Arrays.toString(cards));\n        for (int i = 0; i < cards.length - 1; i++) {\n            int maxIndex = findMaxIndex(cards, i);\n            swapValues(cards, i, maxIndex);\n            System.out.println(Arrays.toString(cards));\n        }\n    }\n}',
        '[7, 3, 5, 2, 8, 4, 6, 9]\n[9, 3, 5, 2, 8, 4, 6, 7]\n[9, 8, 5, 2, 3, 4, 6, 7]\n[9, 8, 7, 2, 3, 4, 6, 5]\n[9, 8, 7, 6, 3, 4, 2, 5]\n[9, 8, 7, 6, 5, 4, 2, 3]\n[9, 8, 7, 6, 5, 4, 2, 3]\n[9, 8, 7, 6, 5, 4, 3, 2]',
    ),
    Trio(
        'T11',
        'Sélection, boucle intérieure depuis 0',
        'import java.util.Arrays;\n\npublic class Main {\n    public static int findMinIndex(int[] values, int start) {\n        int minIndex = start;\n        for (int j = 0; j < values.length; j++) {\n            if (values[j] < values[minIndex]) {\n                minIndex = j;\n            }\n        }\n        return minIndex;\n    }\n\n    public static void swapValues(int[] values, int i, int j) {\n        int saved = values[i];\n        values[i] = values[j];\n        values[j] = saved;\n    }\n\n    public static void main(String[] args) {\n        int[] cards = {7, 3, 5, 2, 8, 4, 6, 9};\n        System.out.println(Arrays.toString(cards));\n        for (int i = 0; i < cards.length - 1; i++) {\n            int minIndex = findMinIndex(cards, i);\n            swapValues(cards, i, minIndex);\n            System.out.println(Arrays.toString(cards));\n        }\n    }\n}',
        '[7, 3, 5, 2, 8, 4, 6, 9]\n[2, 3, 5, 7, 8, 4, 6, 9]\n[3, 2, 5, 7, 8, 4, 6, 9]\n[3, 5, 2, 7, 8, 4, 6, 9]\n[3, 5, 7, 2, 8, 4, 6, 9]\n[3, 5, 7, 8, 2, 4, 6, 9]\n[3, 5, 7, 8, 4, 2, 6, 9]\n[3, 5, 7, 8, 4, 6, 2, 9]',
    ),
]

# Ces paires ont les mêmes cartes Cartes : elles sont interchangeables.
SAME_HAND = [("T01", "T04"), ("T05", "T07")]
REMOVAL_ORDER = "T10, T06, T08"

CODE_KINDS = ("code", "hand", "end")
_codes_pool = random.Random("seance-11-cartes-trios").sample(range(100, 1000), len(TRIOS) * len(CODE_KINDS))
CODES = {
    t.id: dict(zip(CODE_KINDS, _codes_pool[index * len(CODE_KINDS):(index + 1) * len(CODE_KINDS)]))
    for index, t in enumerate(TRIOS)
}

# Zone utile d'une carte en paysage, en millimètres
WIDTH_MM = 262
HEIGHT_MM = 170
MONO_RATIO = 0.6  # largeur d'un caractère de DejaVu Sans Mono, en em
PT_TO_MM = 0.3528


def font_for(lines, max_pt, line_height=1.2, width_mm=WIDTH_MM):
    """La plus grande taille qui fait tenir toutes les lignes, sans retour à la
    ligne : une ligne de code coupée en deux sur une carte se lit mal."""
    longest = max(len(line) for line in lines)
    by_width = width_mm / (longest * MONO_RATIO * PT_TO_MM)
    by_height = HEIGHT_MM / (len(lines) * line_height * PT_TO_MM)
    return min(max_pt, by_width, by_height)


def parse(line):
    return [int(x) for x in line.strip("[]").split(", ")]


def check():
    """Les cartes Fin doivent toutes différer ; les cartes Cartes aussi, sauf
    les paires annoncées."""
    hands = {t.id: tuple(t.output.split("\n")[1:3]) for t in TRIOS}
    ends = [tuple(t.output.split("\n")[3:]) for t in TRIOS]
    if len(set(ends)) != len(ends):
        sys.exit("Deux cartes Fin identiques.")
    for a in hands:
        for b in hands:
            if a < b and hands[a] == hands[b] and (a, b) not in SAME_HAND:
                sys.exit(f"{a} et {b} ont les mêmes cartes Cartes, sans être annoncés.")


def code_card(t):
    lines = t.code.split("\n")
    width = len(str(len(lines))) + 2
    size = font_for([" " * width + line for line in lines], 22)
    return card("code", t.id, numbered_code_body(t.code, font_pt=size), footer_text=CODES[t.id]["code"])


def playing_card(rank):
    svg = (IMAGES / f"{rank}_of_spades.svg").read_text(encoding="utf-8")
    return f'<div class="playing-card" role="img" aria-label="{rank} de pique">{svg}</div>'


def hand_card(t):
    rows = []
    for number, line in enumerate(t.output.split("\n")[1:3], start=2):
        cards = "".join(
            f'<div class="slot">{playing_card(rank)}<span class="index">{index}</span></div>'
            for index, rank in enumerate(parse(line))
        )
        rows.append(f'<div class="hand-row"><p class="hand-label">Ligne {number}</p><div class="hand">{cards}</div></div>')
    return card("hand", t.id, '<div class="hands">' + "".join(rows) + "</div>", footer_text=CODES[t.id]["hand"])


def end_card(t):
    lines = t.output.split("\n")[3:]
    text = "\n".join(f"{number} : {html.escape(line)}" for number, line in enumerate(lines, start=4))
    size = font_for(text.split("\n"), 26, width_mm=WIDTH_MM - 24)
    body = f'<pre class="console" style="font-size:{size:.1f}pt">{text}</pre>'
    return card("end", t.id, body, footer_text=CODES[t.id]["end"])


def solutions_page():
    rows = []
    for t in TRIOS:
        codes = CODES[t.id]
        lines = t.output.split("\n")
        rows.append(
            f"<tr><td>{t.id}</td><td>{html.escape(t.description)}</td><td>{len(lines)}</td>"
            f"<td><code>{html.escape(lines[-1])}</code></td>"
            f"<td>C {codes['code']} &middot; K {codes['hand']} &middot; F {codes['end']}</td></tr>"
        )
    pairs = ", ".join(f"{a} et {b}" for a, b in SAME_HAND)
    return f"""
<div class="page portrait solutions">
  <h1>Séance 11 - Des tris en trio</h1>
  <p>Solutions des trios, pour l'équipe enseignante. Les cartes ne portent pas
  d'identifiant de trio, seulement un code à trois chiffres : C pour Code, K
  pour Cartes, F pour Fin. Toutes les cartes sont en paysage.</p>
  <p><b>{pairs}</b> ont exactement les mêmes cartes Cartes : un trio qui a la
  carte Cartes de l'autre est juste. Seule la carte Fin les distingue, par son
  nombre de lignes.</p>
  <p>Avec 35 personnes, deux binômes partagent chacun une carte. Avec moins de
  33 personnes, retirer des trios dans cet ordre : {REMOVAL_ORDER}. Garder
  toujours ensemble {pairs}.</p>
  <table>
    <colgroup><col class="col-trio"><col class="col-desc"><col class="col-lines"><col class="col-last"><col class="col-codes"></colgroup>
    <thead><tr><th>Trio</th><th>Code</th><th>Lignes</th><th>Dernière ligne</th><th>Codes</th></tr></thead>
    <tbody>{"".join(rows)}</tbody>
  </table>
</div>"""


EXTRA_CSS = """
.code.numbered { line-height: 1.2; }
.landscape > .card .console { padding: 5mm 8mm; min-width: 0; line-height: 1.2; white-space: pre; }
.hands { display: flex; flex-direction: column; gap: 6mm; }
.hand-row { display: flex; flex-direction: column; align-items: center; margin-bottom: 3mm; }
.hand-label { margin: 0 0 1mm; font-size: 14pt; font-weight: bold; color: #3C3F41; }
.hand { display: flex; gap: 3mm; }
.slot { display: flex; flex-direction: column; align-items: center; }
.playing-card svg { width: 26mm; height: auto; display: block; }
.slot .index { font-size: 12pt; color: #555; margin-top: 1mm; font-family: "DejaVu Sans Mono", monospace; }
.solutions { font-size: 9.5pt; }
.solutions table { table-layout: fixed; }
.solutions .col-trio { width: 7%; }
.solutions .col-desc { width: 33%; }
.solutions .col-lines { width: 8%; }
.solutions .col-last { width: 27%; }
.solutions .col-codes { width: 25%; }
"""


JDK_IMAGE = "eclipse-temurin:25-jdk"


def verify():
    """Exécute chaque code avec le JDK du cours et compare sa sortie."""
    failures = 0
    for t in TRIOS:
        with tempfile.TemporaryDirectory() as folder:
            Path(folder, "Main.java").write_text(t.code + "\n", encoding="utf-8")
            run = subprocess.run(
                ["docker", "run", "--rm", "-v", f"{folder}:/w", "-w", "/w", JDK_IMAGE, "java", "Main.java"],
                capture_output=True, text=True, check=False,
            )
        actual = run.stdout.rstrip("\n")
        if actual == t.output:
            print(f"{t.id} : sortie conforme")
        else:
            failures += 1
            print(f"{t.id} : SORTIE DIFFÉRENTE\n--- écrite ---\n{t.output}\n--- obtenue ---\n{actual}{run.stderr}")
    sys.exit(1 if failures else 0)


def main():
    if "--verify" in sys.argv:
        verify()
    check()
    pages = [solutions_page()]
    pages += one_per_page([code_card(t) for t in TRIOS])
    pages += one_per_page([hand_card(t) for t in TRIOS])
    pages += one_per_page([end_card(t) for t in TRIOS])
    write(document("Séance 11 - Cartes de l'activité", pages, EXTRA_CSS), HTML_OUT, PDF_OUT)


if __name__ == "__main__":
    main()
