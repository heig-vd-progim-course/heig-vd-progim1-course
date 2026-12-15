"""Outils communs aux cartes d'activité à imprimer.

Chaque séance qui a des cartes a son propre script dans
`materiel/NN-nom-de-la-seance/generer-cartes.py`. Il décrit ses cartes et
s'appuie sur ce module pour la coloration du code, la mise en page, les
diagrammes PlantUML et la production du PDF.

Les couleurs du code reprennent la coloration syntaxique d'IntelliJ IDEA,
thème clair.
"""

import html
import re
import shutil
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

# Couleurs d'IntelliJ IDEA, thème clair
COLOR_KEYWORD = "#0033B3"
COLOR_NUMBER = "#1750EB"
COLOR_STRING = "#067D17"
COLOR_METHOD = "#00627A"
COLOR_FIELD = "#871094"
COLOR_TEXT = "#080808"

# Bandeaux des sortes de cartes
BAND_STATEMENT = COLOR_STRING  # du texte en français, comme une chaîne
BAND_CODE = COLOR_KEYWORD  # la couleur des mots-clés
BAND_OUTPUT = "#3C3F41"  # la console
BAND_DIAGRAM = COLOR_FIELD  # une quatrième couleur de l'éditeur
BAND_ARRAY = "#B35900"  # une couleur que les trois autres bandeaux n'ont pas

KINDS = {
    "statement": ("Énoncé", BAND_STATEMENT),
    "code": ("Code", BAND_CODE),
    "output": ("Sortie", BAND_OUTPUT),
    "diagram": ("Diagramme", BAND_DIAGRAM),
    "sequence": ("Séquence", BAND_DIAGRAM),
    "array": ("Tableau", BAND_ARRAY),
    "grid": ("Grille", BAND_ARRAY),
    "hand": ("Cartes", BAND_ARRAY),
    "end": ("Fin", BAND_OUTPUT),
}

KEYWORDS = {
    "int", "double", "boolean", "while", "for", "do", "if", "else", "return",
    "public", "static", "void", "class", "new", "true", "false", "switch",
    "case", "default", "try", "catch", "throw",
}

TOKEN = re.compile(
    r'(?P<string>"[^"]*")|(?P<number>\b\d+(?:\.\d+)?\b)'
    r"|(?P<word>[A-Za-z_]\w*)|(?P<space>\s+)|(?P<other>.)"
)

PLANTUML_DOCKER_IMAGE = "plantuml/plantuml:1.2026"


def highlight(code):
    """Colore une ligne ou un bloc de Java comme IntelliJ, thème clair."""
    out = []
    tokens = list(TOKEN.finditer(code))
    for index, match in enumerate(tokens):
        text = html.escape(match.group(0))
        kind = match.lastgroup
        if kind == "string":
            out.append(f'<span style="color:{COLOR_STRING}">{text}</span>')
        elif kind == "number":
            out.append(f'<span style="color:{COLOR_NUMBER}">{text}</span>')
        elif kind == "word":
            word = match.group(0)
            following = tokens[index + 1].group(0) if index + 1 < len(tokens) else ""
            previous = tokens[index - 1].group(0) if index > 0 else ""
            if word in KEYWORDS:
                out.append(f'<span style="color:{COLOR_KEYWORD}">{text}</span>')
            elif following == "(":
                out.append(f'<span style="color:{COLOR_METHOD}">{text}</span>')
            elif word == "out" and previous == ".":
                out.append(
                    f'<span style="color:{COLOR_FIELD};font-style:italic">{text}</span>'
                )
            else:
                out.append(text)
        else:
            out.append(text)
    return "".join(out)


def card(kind, card_id, body, show_footer=True, footer_text=None):
    label, color = KINDS[kind]
    if footer_text is not None:
        footer = f"<footer>{html.escape(str(footer_text))}</footer>"
    elif show_footer:
        footer = f"<footer>{card_id}</footer>"
    else:
        footer = ""
    return f"""
<section class="card card-{kind}">
  <header style="background:{color}">{label}</header>
  <div class="card-body">{body}</div>
  {footer}
</section>"""


def statement_body(text):
    return f'<p class="statement">{html.escape(text)}</p>'


def code_body(code):
    return f'<pre class="code">{highlight(code)}</pre>'


def numbered_code_body(code, font_pt=None):
    """Un fichier entier, numéroté comme dans IntelliJ : les numéros de ligne
    d'une trace (`Main.java:7`) se retrouvent sur la carte."""
    lines = code.rstrip("\n").split("\n")
    width = len(str(len(lines)))
    rows = "\n".join(
        f'<span class="line-number">{str(number).rjust(width)}</span>  {highlight(line)}'
        for number, line in enumerate(lines, start=1)
    )
    style = f' style="font-size:{font_pt:.1f}pt"' if font_pt else ""
    return f'<pre class="code numbered"{style}>{rows}</pre>'


def output_body(output):
    if output == "":
        content = '<span class="empty">&nbsp;</span>'
    else:
        content = html.escape(output)
    return f'<pre class="console">{content}</pre>'


def diagram_body(svg):
    return f'<div class="diagram">{svg}</div>'


def array_body(name, before, after, before_label="Au début", after_label="À la fin"):
    """Deux rangées de cases indicées : l'état d'un tableau avant et après."""

    def row(label, values):
        cells = "".join(f"<td>{html.escape(str(v))}</td>" for v in values)
        return f'<tr><th class="row-label">{html.escape(label)}</th>{cells}</tr>'

    indices = "".join(f"<th>{i}</th>" for i in range(len(before)))
    return f"""<table class="array">
  <caption><code>{html.escape(name)}</code></caption>
  <tr class="indices"><th></th>{indices}</tr>
  {row(before_label, before)}
  <tr class="gap"><td colspan="{len(before) + 1}"></td></tr>
  <tr class="indices"><th></th>{indices}</tr>
  {row(after_label, after)}
</table>"""


def array_steps_body(name, steps, note=None, marks=None, icons=None):
    """Toutes les étapes par lesquelles un tableau passe, une rangée par étape.

    `steps` est une liste de couples (étiquette, valeurs), la première étant
    en général l'état de départ. La taille de police s'adapte au nombre de
    rangées pour que tout tienne sur la carte.

    `marks` est une liste parallèle à `steps`, un dict {indice: 'read' |
    'write' | 'both'} par rangée, pour colorer une case et y poser une icône
    (`icons`, un dict {'read': svg, 'write': svg}). Une case 'both' empile les
    deux icônes plutôt que de les poser côte à côte : la lecture de la
    rangée en cours ne doit pas se disputer l'attention avec le chiffre.
    """
    row_count = len(steps)
    size_class = f"array-steps-{min(row_count, 6)}"
    indices = "".join(f"<th>{i}</th>" for i in range(len(steps[0][1])))
    marks = marks if marks is not None else [{}] * len(steps)

    def cell(index, value, row_marks):
        mark = row_marks.get(index)
        if mark is None:
            return f"<td>{html.escape(str(value))}</td>"
        icon_parts = []
        if mark in ("read", "both"):
            icon_parts.append(f'<span class="cell-icon icon-read">{icons["read"]}</span>')
        if mark in ("write", "both"):
            icon_parts.append(f'<span class="cell-icon icon-write">{icons["write"]}</span>')
        stacked = " cell-icons-stacked" if mark == "both" else ""
        icon_html = f'<span class="cell-icons{stacked}">{"".join(icon_parts)}</span>'
        return f'<td class="cell-{mark}">{icon_html}{html.escape(str(value))}</td>'

    rows = "".join(
        f'<tr><th class="row-label">{html.escape(label)}</th>'
        + "".join(cell(index, v, row_marks) for index, v in enumerate(values))
        + "</tr>"
        for (label, values), row_marks in zip(steps, marks)
    )
    note_html = f'<p class="array-note">{html.escape(note)}</p>' if note else ""
    return f"""<div class="array-wrap">
<table class="array {size_class}">
  <caption><code>{html.escape(name)}</code></caption>
  <tr class="indices"><th></th>{indices}</tr>
  {rows}
</table>
{note_html}
</div>"""


def grid_steps_body(name, steps, marks=None, icons=None):
    """Toutes les étapes par lesquelles une grille passe, une petite grille par
    étape, sur une page en portrait.

    `steps` est une liste de couples (étiquette, lignes), `lignes` étant une
    liste de listes. `marks` est une liste parallèle, un dict
    {(ligne, colonne): 'read' | 'write' | 'both'} par étape, pour colorer une
    case et y poser une icône, comme `array_steps_body`. Jusqu'à trois étapes,
    les grilles sont grandes et en une colonne ; au-delà, plus petites et en
    deux colonnes, lues de gauche à droite puis de haut en bas.
    """
    marks = marks if marks is not None else [{}] * len(steps)
    count = len(steps)
    layout = "grid-steps-big" if count <= 3 else ("grid-steps-medium" if count == 4 else "grid-steps-small")
    column_count = len(steps[0][1][0])

    def cell(value, mark):
        if mark is None:
            return f"<td>{html.escape(str(value))}</td>"
        parts = []
        if mark in ("read", "both"):
            parts.append(f'<span class="cell-icon icon-read">{icons["read"]}</span>')
        if mark in ("write", "both"):
            parts.append(f'<span class="cell-icon icon-write">{icons["write"]}</span>')
        stacked = " cell-icons-stacked" if mark == "both" else ""
        return (f'<td class="cell-{mark}"><span class="cell-icons{stacked}">{"".join(parts)}</span>'
                f"{html.escape(str(value))}</td>")

    blocks = []
    for (label, rows), step_marks in zip(steps, marks):
        head = "<tr class=\"indices\"><th></th>" + "".join(f"<th>{j}</th>" for j in range(column_count)) + "</tr>"
        body = "".join(
            f'<tr><th class="row-index">{i}</th>'
            + "".join(cell(v, step_marks.get((i, j))) for j, v in enumerate(row))
            + "</tr>"
            for i, row in enumerate(rows)
        )
        blocks.append(f'<figure class="grid-step"><figcaption>{html.escape(label)}</figcaption>'
                      f'<table class="array grid">{head}{body}</table></figure>')
    return f"""<div class="grid-steps {layout}">
  <p class="grid-name"><code>{html.escape(name)}</code></p>
  <div class="grid-step-list">{"".join(blocks)}</div>
</div>"""


def one_per_page_portrait(cards):
    """Une carte par page, en A4 portrait : pour ce qui est plus haut que large."""
    return [f'<div class="page portrait">{card_html}</div>' for card_html in cards]


def one_per_page(cards):
    """Une carte par page, en A4 paysage : grande, lisible du fond de la salle."""
    return [f'<div class="page landscape">{card_html}</div>' for card_html in cards]


SVG_SIZE = re.compile(r'viewBox="0 0 (?P<w>[\d.]+) (?P<h>[\d.]+)"')


def scale_svgs(svgs, max_width_mm, max_height_mm):
    """Met tous les diagrammes à la même échelle, sans les déformer.

    L'échelle est celle qui fait tenir le plus grand diagramme dans la zone
    donnée. Les autres sont plus petits, mais leur texte a la même taille.
    PlantUML écrit `preserveAspectRatio="none"` et une taille en pixels :
    on remplace les deux.
    """
    sizes = {}
    for key, svg in svgs.items():
        match = SVG_SIZE.search(svg)
        sizes[key] = (float(match["w"]), float(match["h"]))
    scale = min(
        min(max_width_mm / width, max_height_mm / height)
        for width, height in sizes.values()
    )
    scaled = {}
    for key, svg in svgs.items():
        width, height = sizes[key]
        root = re.match(r"<svg[^>]*>", svg).group(0)
        new_root = re.sub(r'\s(style|width|height|preserveAspectRatio)="[^"]*"', "", root)
        new_root = new_root.replace(
            "<svg",
            f'<svg width="{width * scale:.1f}mm" height="{height * scale:.1f}mm" '
            'preserveAspectRatio="xMidYMid meet"',
            1,
        )
        scaled[key] = new_root + svg[len(root):]
    return scaled


def render_plantuml(puml):
    """Produit le SVG d'un diagramme PlantUML, à côté de sa source, et le rend.

    Utilise `/opt/plantuml.jar` s'il existe (dev container), sinon l'image
    Docker du dépôt, comme `generate-diagrams.sh`.
    """
    puml = Path(puml).resolve()
    if Path("/opt/plantuml.jar").exists():
        command = ["java", "-jar", "/opt/plantuml.jar", "-tsvg", str(puml)]
    else:
        command = [
            "docker", "run", "--rm",
            f"--volume={puml.parent}:/data",
            "--user", f"{_uid()}:{_gid()}",
            "--env", "_JAVA_OPTIONS=-Duser.home=/tmp",
            PLANTUML_DOCKER_IMAGE, "-tsvg", f"/data/{puml.name}",
        ]
    subprocess.run(command, check=True, stdout=subprocess.DEVNULL)
    svg = puml.with_suffix(".svg").read_text(encoding="utf-8")
    # Le prologue XML n'a pas sa place au milieu d'une page HTML
    return re.sub(r"^<\?xml[^>]*\?>", "", svg).strip()


def _uid():
    import os
    return os.getuid()


def _gid():
    import os
    return os.getgid()


BASE_CSS = f"""
@page {{ size: A4 portrait; margin: 0; }}
@page landscape {{ size: A4 landscape; margin: 0; }}
* {{ box-sizing: border-box; }}
body {{ margin: 0; font-family: "DejaVu Sans", Arial, sans-serif; color: {COLOR_TEXT}; }}
.page {{ break-after: page; overflow: hidden; }}
.page:last-child {{ break-after: auto; }}
.portrait {{ width: 210mm; height: 297mm; }}
.landscape {{ page: landscape; width: 297mm; height: 210mm; }}
.card {{
  position: relative; width: 210mm; height: 148.5mm;
  border-bottom: 0.3mm dashed #999; display: flex; flex-direction: column;
}}
.card:last-child {{ border-bottom: none; }}
.card header {{
  color: white; font-size: 22pt; font-weight: bold; letter-spacing: 0.08em;
  text-transform: uppercase; padding: 4mm 10mm;
  -webkit-print-color-adjust: exact; print-color-adjust: exact;
}}
.card-body {{ flex: 1; display: flex; align-items: center; justify-content: center; padding: 6mm 14mm; }}
.card footer {{ position: absolute; right: 6mm; bottom: 4mm; font-size: 8pt; color: #bbb; }}
.statement {{ font-size: 34pt; line-height: 1.25; text-align: center; margin: 0; }}
pre {{ font-family: "DejaVu Sans Mono", "JetBrains Mono", monospace; margin: 0; }}
.code {{ font-size: 25pt; line-height: 1.35; }}
.console {{
  font-size: 28pt; line-height: 1.15; background: #F2F2F2; border: 0.5mm solid #CCC;
  padding: 4mm 18mm; min-width: 70mm; min-height: 30mm; text-align: left;
  -webkit-print-color-adjust: exact; print-color-adjust: exact;
}}
.code .line-number {{ color: #AEB3C2; }}
.diagram {{ display: flex; align-items: center; justify-content: center; }}
.array {{ border-collapse: separate; border-spacing: 0; font-size: 30pt; }}
.array caption {{ font-size: 24pt; margin-bottom: 4mm; text-align: left; }}
.array td {{
  border: 0.6mm solid {COLOR_TEXT}; width: 30mm; height: 24mm; text-align: center;
  font-family: "DejaVu Sans Mono", "JetBrains Mono", monospace; color: {COLOR_NUMBER};
}}
.array tr.indices th {{ font-size: 16pt; color: #777; font-weight: normal; padding-bottom: 1mm; }}
.array th.row-label {{ font-size: 20pt; text-align: right; padding-right: 6mm; white-space: nowrap; }}
.array tr.gap td {{ border: none; height: 10mm; }}
.landscape > .card {{ width: 297mm; height: 210mm; border-bottom: none; }}
.landscape > .card header {{ font-size: 26pt; padding: 5mm 12mm; }}
.landscape > .card footer {{ font-size: 10pt; right: 8mm; bottom: 6mm; }}
.landscape > .card .card-body {{ padding: 8mm 16mm; }}
.landscape > .card .statement {{ font-size: 46pt; }}
.landscape > .card .code {{ font-size: 32pt; }}
.landscape > .card .console {{ font-size: 40pt; padding: 6mm 24mm; min-width: 100mm; min-height: 40mm; }}
.portrait > .card {{ width: 210mm; height: 297mm; border-bottom: none; }}
.portrait > .card header {{ font-size: 26pt; padding: 5mm 12mm; }}
.portrait > .card footer {{ font-size: 10pt; right: 8mm; bottom: 6mm; }}
.portrait > .card .card-body {{ padding: 8mm 12mm; }}
.solutions {{ padding: 14mm 14mm; font-size: 9.5pt; }}
.solutions h1 {{ font-size: 15pt; margin: 0 0 3mm; }}
.solutions p {{ margin: 0 0 3mm; }}
.solutions table {{ border-collapse: collapse; width: 100%; }}
.solutions th, .solutions td {{ border: 0.2mm solid #999; padding: 1.2mm 2mm; vertical-align: top; text-align: left; }}
.mini {{ font-size: 7.5pt; line-height: 1.2; }}
"""


def document(title, pages, extra_css=""):
    body = "".join(pages).replace("{pages}", str(len(pages)))
    return f"""<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<title>{html.escape(title)}</title>
<style>{BASE_CSS}{extra_css}</style>
</head>
<body>{body}</body>
</html>
"""


def find_chrome():
    for name in ("google-chrome", "chromium", "chromium-browser", "google-chrome-stable"):
        path = shutil.which(name)
        if path:
            return path
    return None


def write(html_text, html_out, pdf_out):
    """Écrit le HTML, puis le PDF avec Chrome ou Chromium en mode headless."""
    html_out = Path(html_out)
    pdf_out = Path(pdf_out)
    html_out.write_text(html_text, encoding="utf-8")
    print(f"HTML : {html_out.relative_to(ROOT)}")

    chrome = find_chrome()
    if chrome is None:
        print("Chrome introuvable : ouvrez le HTML et imprimez-le en PDF.")
        return

    pdf_out.parent.mkdir(parents=True, exist_ok=True)
    subprocess.run(
        [
            chrome, "--headless", "--disable-gpu", "--no-pdf-header-footer",
            f"--print-to-pdf={pdf_out}", html_out.as_uri(),
        ],
        check=True,
        stderr=subprocess.DEVNULL,
    )
    print(f"PDF : {pdf_out.relative_to(ROOT)}")
