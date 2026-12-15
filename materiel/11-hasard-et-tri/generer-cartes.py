#!/usr/bin/env python3
"""Cartes à imprimer pour l'activité de la séance 11, Des tris en duo.

Chaque paire réunit deux cartes qui décrivent le même programme : il trie la
main {7, 3, 5, 2, 4, 9} et affiche le tableau au départ, puis après chaque
passage.

- Code : le fichier `Main.java` entier, numéroté, en paysage.
- Cartes : toute la sortie, une ligne par passage, dessinée avec de vraies
  cartes à jouer, en portrait. Comme dans le matériel de tri de l'année
  passée, une carte hachurée a changé de place pendant ce passage, et une
  carte au bord vert, cochée, est dans la partie que les passages déjà faits
  ont rangée (SETTLED), à sa place dans le tableau trié, et n'en bouge plus.
  Un code bogué, qui ne finit pas trié, ne reçoit que les coches justes.

Six cartes et non huit comme dans les théories : la sortie la plus longue
(T04) a sept lignes, et tient sur une page avec des cartes lisibles. Une
sortie plus longue que MAX_ROWS lignes perd ses lignes du milieu : un « ... »
prend la place de l'avant-avant-dernière ligne, suivi des deux dernières. Les
hachures de la ligne qui suit « ... » se comparent alors à une ligne cachée.

Les images des cartes viennent de vector-playing-cards (domaine public), comme
le matériel de tri du cours de l'année passée. La mise en page et la coloration
du code sont dans `materiel/cartes.py`.

    python3 materiel/11-hasard-et-tri/generer-cartes.py

Toute sortie écrite ici a été obtenue en exécutant le code avec le JDK 25 du
cours (25.0.5). Si vous modifiez un code, vérifiez toutes les sorties :

    python3 materiel/11-hasard-et-tri/generer-cartes.py --verify

exécute chaque code dans l'image Docker `eclipse-temurin:25-jdk` et compare sa
sortie à celle écrite ici, sans produire de PDF.

Onze paires, 22 cartes, une par binôme. Chaque carte porte, en bas à droite,
un code à trois chiffres tiré au hasard (mais fixe d'une génération à
l'autre). La feuille de solutions les réunit par paire.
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

from cartes import ROOT, card, document, numbered_code_body, one_per_page, one_per_page_portrait, write  # noqa: E402

HTML_OUT = HERE / "cartes.html"
PDF_OUT = ROOT / "docs" / "98-equipe-enseignante" / "materiel" / "11-hasard-et-tri-cartes.pdf"
IMAGES = HERE / "images"


@dataclass
class Pair:
    id: str
    description: str
    code: str
    output: str


PAIRS = [
    Pair(
        'T01',
        'Sélection',
        'import java.util.Arrays;\n\npublic class Main {\n    public static int findMinIndex(int[] values, int start) {\n        int minIndex = start;\n        for (int j = start + 1; j < values.length; j++) {\n            if (values[j] < values[minIndex]) {\n                minIndex = j;\n            }\n        }\n        return minIndex;\n    }\n\n    public static void swapValues(int[] values, int i, int j) {\n        int saved = values[i];\n        values[i] = values[j];\n        values[j] = saved;\n    }\n\n    public static void main(String[] args) {\n        int[] cards = {7, 3, 5, 2, 4, 9};\n        System.out.println(Arrays.toString(cards));\n        for (int i = 0; i < cards.length - 1; i++) {\n            int minIndex = findMinIndex(cards, i);\n            swapValues(cards, i, minIndex);\n            System.out.println(Arrays.toString(cards));\n        }\n    }\n}',
        '[7, 3, 5, 2, 4, 9]\n[2, 3, 5, 7, 4, 9]\n[2, 3, 5, 7, 4, 9]\n[2, 3, 4, 7, 5, 9]\n[2, 3, 4, 5, 7, 9]\n[2, 3, 4, 5, 7, 9]',
    ),
    Pair(
        'T02',
        'Sélection, échange qui écrase',
        'import java.util.Arrays;\n\npublic class Main {\n    public static int findMinIndex(int[] values, int start) {\n        int minIndex = start;\n        for (int j = start + 1; j < values.length; j++) {\n            if (values[j] < values[minIndex]) {\n                minIndex = j;\n            }\n        }\n        return minIndex;\n    }\n\n    public static void swapValues(int[] values, int i, int j) {\n        values[i] = values[j];\n        values[j] = values[i];\n    }\n\n    public static void main(String[] args) {\n        int[] cards = {7, 3, 5, 2, 4, 9};\n        System.out.println(Arrays.toString(cards));\n        for (int i = 0; i < cards.length - 1; i++) {\n            int minIndex = findMinIndex(cards, i);\n            swapValues(cards, i, minIndex);\n            System.out.println(Arrays.toString(cards));\n        }\n    }\n}',
        '[7, 3, 5, 2, 4, 9]\n[2, 3, 5, 2, 4, 9]\n[2, 2, 5, 2, 4, 9]\n[2, 2, 2, 2, 4, 9]\n[2, 2, 2, 2, 4, 9]\n[2, 2, 2, 2, 4, 9]',
    ),
    Pair(
        'T03',
        'Sélection, la plus grande au bout',
        'import java.util.Arrays;\n\npublic class Main {\n    public static int findMaxIndex(int[] values, int last) {\n        int maxIndex = 0;\n        for (int j = 1; j <= last; j++) {\n            if (values[j] > values[maxIndex]) {\n                maxIndex = j;\n            }\n        }\n        return maxIndex;\n    }\n\n    public static void swapValues(int[] values, int i, int j) {\n        int saved = values[i];\n        values[i] = values[j];\n        values[j] = saved;\n    }\n\n    public static void main(String[] args) {\n        int[] cards = {7, 3, 5, 2, 4, 9};\n        System.out.println(Arrays.toString(cards));\n        for (int last = cards.length - 1; last > 0; last--) {\n            int maxIndex = findMaxIndex(cards, last);\n            swapValues(cards, last, maxIndex);\n            System.out.println(Arrays.toString(cards));\n        }\n    }\n}',
        '[7, 3, 5, 2, 4, 9]\n[7, 3, 5, 2, 4, 9]\n[4, 3, 5, 2, 7, 9]\n[4, 3, 2, 5, 7, 9]\n[2, 3, 4, 5, 7, 9]\n[2, 3, 4, 5, 7, 9]',
    ),
    Pair(
        'T04',
        'Sélection, i < cards.length',
        'import java.util.Arrays;\n\npublic class Main {\n    public static int findMinIndex(int[] values, int start) {\n        int minIndex = start;\n        for (int j = start + 1; j < values.length; j++) {\n            if (values[j] < values[minIndex]) {\n                minIndex = j;\n            }\n        }\n        return minIndex;\n    }\n\n    public static void swapValues(int[] values, int i, int j) {\n        int saved = values[i];\n        values[i] = values[j];\n        values[j] = saved;\n    }\n\n    public static void main(String[] args) {\n        int[] cards = {7, 3, 5, 2, 4, 9};\n        System.out.println(Arrays.toString(cards));\n        for (int i = 0; i < cards.length; i++) {\n            int minIndex = findMinIndex(cards, i);\n            swapValues(cards, i, minIndex);\n            System.out.println(Arrays.toString(cards));\n        }\n    }\n}',
        '[7, 3, 5, 2, 4, 9]\n[2, 3, 5, 7, 4, 9]\n[2, 3, 5, 7, 4, 9]\n[2, 3, 4, 7, 5, 9]\n[2, 3, 4, 5, 7, 9]\n[2, 3, 4, 5, 7, 9]\n[2, 3, 4, 5, 7, 9]',
    ),
    Pair(
        'T05',
        'Bulles',
        'import java.util.Arrays;\n\npublic class Main {\n    public static void swapValues(int[] values, int i, int j) {\n        int saved = values[i];\n        values[i] = values[j];\n        values[j] = saved;\n    }\n\n    public static void main(String[] args) {\n        int[] cards = {7, 3, 5, 2, 4, 9};\n        System.out.println(Arrays.toString(cards));\n        for (int i = 0; i < cards.length - 1; i++) {\n            for (int j = 0; j < (cards.length - 1) - i; j++) {\n                if (cards[j] > cards[j + 1]) {\n                    swapValues(cards, j, j + 1);\n                }\n            }\n            System.out.println(Arrays.toString(cards));\n        }\n    }\n}',
        '[7, 3, 5, 2, 4, 9]\n[3, 5, 2, 4, 7, 9]\n[3, 2, 4, 5, 7, 9]\n[2, 3, 4, 5, 7, 9]\n[2, 3, 4, 5, 7, 9]\n[2, 3, 4, 5, 7, 9]',
    ),
    Pair(
        'T06',
        'Bulles, décroissant',
        'import java.util.Arrays;\n\npublic class Main {\n    public static void swapValues(int[] values, int i, int j) {\n        int saved = values[i];\n        values[i] = values[j];\n        values[j] = saved;\n    }\n\n    public static void main(String[] args) {\n        int[] cards = {7, 3, 5, 2, 4, 9};\n        System.out.println(Arrays.toString(cards));\n        for (int i = 0; i < cards.length - 1; i++) {\n            for (int j = 0; j < (cards.length - 1) - i; j++) {\n                if (cards[j] < cards[j + 1]) {\n                    swapValues(cards, j, j + 1);\n                }\n            }\n            System.out.println(Arrays.toString(cards));\n        }\n    }\n}',
        '[7, 3, 5, 2, 4, 9]\n[7, 5, 3, 4, 9, 2]\n[7, 5, 4, 9, 3, 2]\n[7, 5, 9, 4, 3, 2]\n[7, 9, 5, 4, 3, 2]\n[9, 7, 5, 4, 3, 2]',
    ),
    Pair(
        'T07',
        "Bulles, arrêt quand un passage n'échange rien",
        'import java.util.Arrays;\n\npublic class Main {\n    public static void swapValues(int[] values, int i, int j) {\n        int saved = values[i];\n        values[i] = values[j];\n        values[j] = saved;\n    }\n\n    public static void main(String[] args) {\n        int[] cards = {7, 3, 5, 2, 4, 9};\n        System.out.println(Arrays.toString(cards));\n        boolean hasSwapped = true;\n        int last = cards.length - 1;\n        while (hasSwapped) {\n            hasSwapped = false;\n            for (int j = 0; j < last; j++) {\n                if (cards[j] > cards[j + 1]) {\n                    swapValues(cards, j, j + 1);\n                    hasSwapped = true;\n                }\n            }\n            last--;\n            System.out.println(Arrays.toString(cards));\n        }\n    }\n}',
        '[7, 3, 5, 2, 4, 9]\n[3, 5, 2, 4, 7, 9]\n[3, 2, 4, 5, 7, 9]\n[2, 3, 4, 5, 7, 9]\n[2, 3, 4, 5, 7, 9]',
    ),
    Pair(
        'T08',
        'Bulles, de droite à gauche',
        'import java.util.Arrays;\n\npublic class Main {\n    public static void swapValues(int[] values, int i, int j) {\n        int saved = values[i];\n        values[i] = values[j];\n        values[j] = saved;\n    }\n\n    public static void main(String[] args) {\n        int[] cards = {7, 3, 5, 2, 4, 9};\n        System.out.println(Arrays.toString(cards));\n        for (int i = 0; i < cards.length - 1; i++) {\n            for (int j = cards.length - 1; j > i; j--) {\n                if (cards[j - 1] > cards[j]) {\n                    swapValues(cards, j - 1, j);\n                }\n            }\n            System.out.println(Arrays.toString(cards));\n        }\n    }\n}',
        '[7, 3, 5, 2, 4, 9]\n[2, 7, 3, 5, 4, 9]\n[2, 3, 7, 4, 5, 9]\n[2, 3, 4, 7, 5, 9]\n[2, 3, 4, 5, 7, 9]\n[2, 3, 4, 5, 7, 9]',
    ),
    Pair(
        'T09',
        'Sélection, échange à chaque carte plus petite trouvée',
        'import java.util.Arrays;\n\npublic class Main {\n    public static void swapValues(int[] values, int i, int j) {\n        int saved = values[i];\n        values[i] = values[j];\n        values[j] = saved;\n    }\n\n    public static void main(String[] args) {\n        int[] cards = {7, 3, 5, 2, 4, 9};\n        System.out.println(Arrays.toString(cards));\n        for (int i = 0; i < cards.length - 1; i++) {\n            for (int j = i + 1; j < cards.length; j++) {\n                if (cards[j] < cards[i]) {\n                    swapValues(cards, i, j);\n                }\n            }\n            System.out.println(Arrays.toString(cards));\n        }\n    }\n}',
        '[7, 3, 5, 2, 4, 9]\n[2, 7, 5, 3, 4, 9]\n[2, 3, 7, 5, 4, 9]\n[2, 3, 4, 7, 5, 9]\n[2, 3, 4, 5, 7, 9]\n[2, 3, 4, 5, 7, 9]',
    ),
    Pair(
        'T10',
        'Sélection, décroissant',
        'import java.util.Arrays;\n\npublic class Main {\n    public static int findMaxIndex(int[] values, int start) {\n        int maxIndex = start;\n        for (int j = start + 1; j < values.length; j++) {\n            if (values[j] > values[maxIndex]) {\n                maxIndex = j;\n            }\n        }\n        return maxIndex;\n    }\n\n    public static void swapValues(int[] values, int i, int j) {\n        int saved = values[i];\n        values[i] = values[j];\n        values[j] = saved;\n    }\n\n    public static void main(String[] args) {\n        int[] cards = {7, 3, 5, 2, 4, 9};\n        System.out.println(Arrays.toString(cards));\n        for (int i = 0; i < cards.length - 1; i++) {\n            int maxIndex = findMaxIndex(cards, i);\n            swapValues(cards, i, maxIndex);\n            System.out.println(Arrays.toString(cards));\n        }\n    }\n}',
        '[7, 3, 5, 2, 4, 9]\n[9, 3, 5, 2, 4, 7]\n[9, 7, 5, 2, 4, 3]\n[9, 7, 5, 2, 4, 3]\n[9, 7, 5, 4, 2, 3]\n[9, 7, 5, 4, 3, 2]',
    ),
    Pair(
        'T11',
        'Sélection, boucle intérieure depuis 0',
        'import java.util.Arrays;\n\npublic class Main {\n    public static int findMinIndex(int[] values, int start) {\n        int minIndex = start;\n        for (int j = 0; j < values.length; j++) {\n            if (values[j] < values[minIndex]) {\n                minIndex = j;\n            }\n        }\n        return minIndex;\n    }\n\n    public static void swapValues(int[] values, int i, int j) {\n        int saved = values[i];\n        values[i] = values[j];\n        values[j] = saved;\n    }\n\n    public static void main(String[] args) {\n        int[] cards = {7, 3, 5, 2, 4, 9};\n        System.out.println(Arrays.toString(cards));\n        for (int i = 0; i < cards.length - 1; i++) {\n            int minIndex = findMinIndex(cards, i);\n            swapValues(cards, i, minIndex);\n            System.out.println(Arrays.toString(cards));\n        }\n    }\n}',
        '[7, 3, 5, 2, 4, 9]\n[2, 3, 5, 7, 4, 9]\n[3, 2, 5, 7, 4, 9]\n[3, 5, 2, 7, 4, 9]\n[3, 5, 7, 2, 4, 9]\n[3, 5, 7, 4, 2, 9]',
    ),
]

# Ce qu'un passage garantit, pour marquer les cartes à leur place définitive :
# "left", la partie triée grandit par la gauche (une carte de plus par passage) ;
# "right", par la droite.
SETTLED = {
    "T01": "left", "T02": "left", "T03": "right", "T04": "left", "T05": "right",
    "T06": "right", "T07": "right", "T08": "left", "T09": "left", "T10": "left",
    "T11": "left",
}
REMOVAL_ORDER = "T06, T03, T11, T02, T10"
MAX_ROWS = 7

CODE_KINDS = ("code", "hand")
_codes_pool = random.Random("seance-11-cartes-paires").sample(range(100, 1000), len(PAIRS) * len(CODE_KINDS))
CODES = {
    p.id: dict(zip(CODE_KINDS, _codes_pool[index * len(CODE_KINDS):(index + 1) * len(CODE_KINDS)]))
    for index, p in enumerate(PAIRS)
}

# Zone utile d'une carte en paysage, en millimètres
WIDTH_MM = 262
HEIGHT_MM = 170
MONO_RATIO = 0.6  # largeur d'un caractère de DejaVu Sans Mono, en em
PT_TO_MM = 0.3528

# Les couleurs des vidéos de la séance : orange et vert foncés, contraste
# d'au moins 4,5:1 sur le blanc. Le motif et la coche doublent la couleur.
ORANGE = "#C2410C"
GREEN = "#047857"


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
    """Deux cartes Cartes ne doivent jamais être identiques."""
    outputs = [p.output for p in PAIRS]
    if len(set(outputs)) != len(outputs):
        sys.exit("Deux cartes Cartes identiques.")
    if set(SETTLED) != {p.id for p in PAIRS}:
        sys.exit("SETTLED ne couvre pas exactement les paires.")
    if MAX_ROWS < 4:
        sys.exit("MAX_ROWS doit valoir au moins 4 : la main de départ, « ... » et deux lignes.")


def target_of(rows):
    """Le tableau trié vers lequel va le programme : sa dernière ligne si elle
    contient les cartes de départ dans l'ordre, croissant ou décroissant ;
    sinon, les cartes de départ dans l'ordre croissant (un programme bogué)."""
    first, last = rows[0], rows[-1]
    if last in (sorted(first), sorted(first, reverse=True)):
        return last
    return sorted(first)


def marks(p):
    """Pour chaque ligne de la sortie, l'état de chaque place : "moved" si la
    carte a changé pendant ce passage, "sorted" si elle est à sa place
    définitive, les deux à la fois, ou rien."""
    rows = [parse(line) for line in p.output.split("\n")]
    size = len(rows[0])
    target = target_of(rows)
    states = []
    for number, row in enumerate(rows):
        # après `number` passages, `number` places sont rangées
        if SETTLED[p.id] == "left":
            claimed = set(range(min(number, size)))
        else:
            claimed = set(range(max(size - number, 0), size))
        # un code juste a tout rangé à la fin ; un code bogué n'a rien garanti
        if rows[-1] == target and (len(claimed) >= size - 1 or number == len(rows) - 1):
            claimed = set(range(size))
        row_states = []
        for place in range(size):
            state = set()
            if number > 0 and row[place] != rows[number - 1][place]:
                state.add("moved")
            stays = all(later[place] == row[place] for later in rows[number:])
            if number > 0 and place in claimed and row[place] == target[place] and stays:
                state.add("sorted")
            row_states.append(state)
        states.append(row_states)
    return rows, states


# Le motif des rayures, défini une fois par carte Cartes et partagé par ses
# cartes à jouer hachurées.
HATCH_DEFS = (
    '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>'
    '<pattern id="hatch" width="14" height="14" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">'
    f'<path stroke="{ORANGE}" stroke-width="6" d="M0 0v14" opacity=".55"/></pattern></defs></svg>'
)
CHECK_PATH = "m53.54 150 20 20 40-50"


def overlay(state):
    """Le motif de l'année passée, par-dessus l'image de la carte : rayures et
    bord orange si elle a bougé, bord vert et coche si elle est rangée. La
    coche est sous le centre de la carte, pour laisser lire le chiffre."""
    if not state:
        return ""
    parts = []
    if "moved" in state:
        parts.append('<path fill="url(#hatch)" d="M.25.25h166.587v242.167H.25z"/>')
    if "sorted" in state:
        parts.append(
            f'<path fill="none" stroke="#fff" stroke-linecap="round" stroke-linejoin="round" stroke-width="22" d="{CHECK_PATH}"/>'
            f'<path fill="none" stroke="{GREEN}" stroke-linecap="round" stroke-linejoin="round" stroke-width="14" d="{CHECK_PATH}"/>'
        )
    border = GREEN if "sorted" in state else ORANGE
    parts.append(f'<path fill="none" stroke="{border}" stroke-width="7" d="M3.5 3.5h160.087v235.667H3.5z"/>')
    return f'<svg class="overlay" viewBox="0 0 167.087 242.667" aria-hidden="true">{"".join(parts)}</svg>'


def code_card(p):
    lines = p.code.split("\n")
    width = len(str(len(lines))) + 2
    size = font_for([" " * width + line for line in lines], 22)
    return card("code", p.id, numbered_code_body(p.code, font_pt=size), footer_text=CODES[p.id]["code"])


def playing_card(rank, state):
    svg = (IMAGES / f"{rank}_of_spades.svg").read_text(encoding="utf-8")
    words = [f"{rank} de pique"]
    if "moved" in state:
        words.append("a bougé")
    if "sorted" in state:
        words.append("rangée")
    label = ", ".join(words)
    return f'<div class="playing-card" role="img" aria-label="{label}">{svg}{overlay(state)}</div>'


def shown_rows(count):
    """Les numéros des lignes à dessiner, et None pour « ... » : si la sortie
    est trop longue, l'avant-avant-dernière place affiche « ... », suivie des
    deux dernières lignes."""
    if count <= MAX_ROWS:
        return list(range(count))
    return list(range(MAX_ROWS - 3)) + [None, count - 2, count - 1]


def hand_card(p):
    rows, states = marks(p)
    size = len(rows[0])
    indices = "".join(f'<span class="index">{place}</span>' for place in range(size))
    html_rows = [f'<div class="hand-row indices"><p class="hand-label"></p><div class="hand">{indices}</div></div>']
    for number in shown_rows(len(rows)):
        if number is None:
            html_rows.append(f'<div class="hand-row ellipsis"><p class="hand-label"></p><p class="dots" style="width:calc({size} * 21mm + {size - 1} * 3mm)">...</p></div>')
            continue
        cards = "".join(playing_card(rank, states[number][place]) for place, rank in enumerate(rows[number]))
        html_rows.append(f'<div class="hand-row"><p class="hand-label">Ligne {number + 1}</p><div class="hand">{cards}</div></div>')
    legend = (
        '<p class="legend"><span class="key moved"></span> a changé depuis la ligne précédente'
        '<span class="key sorted">&#10003;</span> à sa place, garantie par les passages faits</p>'
    )
    body = HATCH_DEFS + '<div class="hands">' + "".join(html_rows) + "</div>" + legend
    return card("hand", p.id, body, footer_text=CODES[p.id]["hand"])


def solutions_page():
    rows = []
    for p in PAIRS:
        codes = CODES[p.id]
        lines = p.output.split("\n")
        rows.append(
            f"<tr><td>{p.id}</td><td>{html.escape(p.description)}</td><td>{len(lines)}</td>"
            f"<td><code>{html.escape(lines[-1])}</code></td>"
            f"<td>C {codes['code']} &middot; K {codes['hand']}</td></tr>"
        )
    return f"""
<div class="page portrait solutions">
  <h1>Séance 11 - Des tris en duo</h1>
  <p>Solutions des paires, pour l'équipe enseignante. Les cartes ne portent pas
  d'identifiant de paire, seulement un code à trois chiffres : C pour Code, K
  pour Cartes. Les cartes Code sont en paysage, les cartes Cartes en portrait.
  Imprimer en couleur, recto seul.</p>
  <p>Une carte par groupe (binôme ou trinôme), un nombre pair de groupes :
  onze paires pour 22 groupes au plus. Avec moins de groupes, retirer des
  paires dans cet ordre : {REMOVAL_ORDER}. Garder toujours T08 et T09, et
  ensemble T01 et T04, T05 et T07.</p>
  <table>
    <colgroup><col class="col-pair"><col class="col-desc"><col class="col-lines"><col class="col-last"><col class="col-codes"></colgroup>
    <thead><tr><th>Paire</th><th>Programme</th><th>Lignes</th><th>Dernière ligne</th><th>Codes</th></tr></thead>
    <tbody>{"".join(rows)}</tbody>
  </table>
</div>"""


EXTRA_CSS = f"""
.code.numbered {{ line-height: 1.2; }}
.portrait > .card-hand .card-body {{ flex-direction: column; justify-content: center; gap: 4mm; padding: 6mm 10mm 14mm; }}
.hands {{ display: flex; flex-direction: column; gap: 2.5mm; }}
.hand-row {{ display: flex; align-items: center; gap: 4mm; }}
.hand-label {{ width: 24mm; margin: 0; font-size: 14pt; font-weight: bold; color: #3C3F41; text-align: right; white-space: nowrap; }}
.hand {{ display: flex; gap: 3mm; }}
.playing-card {{ position: relative; width: 21mm; }}
.playing-card svg {{ width: 21mm; height: auto; display: block; }}
.playing-card svg.overlay {{ position: absolute; inset: 0; width: 100%; height: 100%; }}
.hand-row.indices .index {{ width: 21mm; text-align: center; font-size: 12pt; color: #555; font-family: "DejaVu Sans Mono", monospace; }}
.hand-row.ellipsis .dots {{ margin: 0; text-align: center; font-size: 28pt; font-weight: bold; letter-spacing: 0.2em; }}
.legend {{ margin: 0; font-size: 11pt; white-space: nowrap; color: #3C3F41; display: flex; align-items: center; gap: 2mm; }}
.legend .key {{ display: inline-block; width: 7mm; height: 9mm; border: 0.8mm solid; border-radius: 0.8mm;
  -webkit-print-color-adjust: exact; print-color-adjust: exact; }}
.legend .key.moved {{ border-color: {ORANGE}; background: repeating-linear-gradient(45deg, {ORANGE}99 0 1mm, transparent 1mm 2.2mm); }}
.legend .key.sorted {{ border-color: {GREEN}; color: {GREEN}; font-weight: bold; text-align: center; line-height: 9mm; margin-left: 6mm; }}
.solutions {{ font-size: 9.5pt; }}
.solutions table {{ table-layout: fixed; }}
.solutions .col-pair {{ width: 8%; }}
.solutions .col-desc {{ width: 37%; }}
.solutions .col-lines {{ width: 8%; }}
.solutions .col-last {{ width: 25%; }}
.solutions .col-codes {{ width: 22%; }}
"""


JDK_IMAGE = "eclipse-temurin:25-jdk"


def verify():
    """Exécute chaque code avec le JDK du cours et compare sa sortie."""
    failures = 0
    for p in PAIRS:
        with tempfile.TemporaryDirectory() as folder:
            Path(folder, "Main.java").write_text(p.code + "\n", encoding="utf-8")
            run = subprocess.run(
                ["docker", "run", "--rm", "-v", f"{folder}:/w", "-w", "/w", JDK_IMAGE, "java", "Main.java"],
                capture_output=True, text=True, check=False,
            )
        actual = run.stdout.rstrip("\n")
        if actual == p.output:
            print(f"{p.id} : sortie conforme")
        else:
            failures += 1
            print(f"{p.id} : SORTIE DIFFÉRENTE\n--- écrite ---\n{p.output}\n--- obtenue ---\n{actual}{run.stderr}")
    sys.exit(1 if failures else 0)


def main():
    if "--verify" in sys.argv:
        verify()
    check()
    pages = [solutions_page()]
    pages += one_per_page([code_card(p) for p in PAIRS])
    pages += one_per_page_portrait([hand_card(p) for p in PAIRS])
    write(document("Séance 11 - Cartes de l'activité", pages, EXTRA_CSS), HTML_OUT, PDF_OUT)


if __name__ == "__main__":
    main()
