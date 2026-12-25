"""Briques communes aux deux videos de la seance 10.

Choix de mise en page, voir docs/98-equipe-enseignante/10-exceptions.md :
fond blanc, texte presque noir (contraste 16:1), une seule couleur vive, le
rouge, reservee a l'exception. Les sous-titres sont incrustes dans un bandeau
blanc en bas de l'image, deux lignes de 42 caracteres au plus.
"""

import json
import os
import pathlib
import re
import textwrap

from manim import (
    DOWN,
    LEFT,
    RIGHT,
    UP,
    WHITE,
    Create,
    DashedLine,
    FadeIn,
    Line,
    Paragraph,
    Rectangle,
    RoundedRectangle,
    Scene,
    Text,
    VGroup,
    config,
)

config.background_color = WHITE
config.pixel_width = 1920
config.pixel_height = 1080
config.frame_rate = 30
if os.environ.get("BROUILLON"):
    # Rendu rapide pour relire la mise en page
    config.pixel_width = 960
    config.pixel_height = 540
    config.frame_rate = 15

INK = "#1F2328"  # texte, 16:1 sur blanc
MUTED = "#57606A"  # texte secondaire, 6.4:1 sur blanc
CALL = "#0B57D0"  # appels, 6.4:1 sur blanc
EXC = "#C62828"  # exception, la meme couleur que sur les diapositives
HIGHLIGHT = "#FFF1B8"  # fond de la ligne de code en cours
PANEL = "#F6F8FA"  # fond du code et de la console
RULE = "#D0D7DE"

SANS = "Noto Sans"
MONO = "Noto Sans Mono"

BUILD = pathlib.Path(__file__).parent / "build"
CAPTION_CHARS = 42
CAPTION_TOP = -2.6


def load_segments(name):
    """Lit les durees mesurees par synthetiser.py."""
    return json.loads((BUILD / f"{name}.json").read_text(encoding="utf-8"))


def wrap(text, width):
    return textwrap.wrap(text, width, break_long_words=False, break_on_hyphens=False)


def fits(text):
    return len(wrap(text, CAPTION_CHARS)) <= 2


def balanced(text):
    """Une ligne si elle suffit, sinon deux lignes de longueurs voisines."""
    if len(text) <= CAPTION_CHARS:
        return text
    for width in range((len(text) + 1) // 2, CAPTION_CHARS + 1):
        lines = wrap(text, width)
        if len(lines) <= 2:
            return "\n".join(lines)
    return "\n".join(wrap(text, CAPTION_CHARS))


def caption_chunks(text):
    """Decoupe le texte en blocs de deux lignes au plus.

    On coupe d'abord entre les phrases, puis, si une phrase ne tient pas en
    deux lignes, apres une virgule : un bloc porte une idee entiere, et une
    ligne ne coupe jamais un mot.
    """
    pieces = []
    for sentence in re.split(r"(?<=[.?!:])\s+", text.strip()):
        if fits(sentence):
            pieces.append(sentence)
            continue
        current = ""
        for clause in re.split(r"(?<=,)\s+", sentence):
            candidate = f"{current} {clause}".strip()
            if current and not fits(candidate):
                pieces.append(current)
                candidate = clause
            current = candidate
        pieces.append(current)
    chunks, current = [], ""
    for piece in pieces:
        candidate = f"{current} {piece}".strip()
        if current and not fits(candidate):
            chunks.append(current)
            candidate = piece
        current = candidate
    chunks.append(current)
    return [balanced(chunk) for chunk in chunks]


def mono(text, size=22, color=INK, **kwargs):
    return Text(text, font=MONO, font_size=size, color=color, **kwargs)


def mono_line(text, size, color=INK):
    """Une ligne de code dont la hauteur ne depend pas des lettres.

    Un caractere invisible pleine hauteur en tete donne a toutes les lignes la
    meme boite, donc la meme ligne de base une fois centrees. Le bord gauche
    de la ligne visible est a `char` a droite du bord gauche de la boite.
    """
    line = Text("\u2502" + text, font=MONO, font_size=size, color=color)
    line[0].set_opacity(0)
    return line


def sans(text, size=26, color=INK, **kwargs):
    return Text(text, font=SANS, font_size=size, color=color, **kwargs)


class CodePanel(VGroup):
    """Un fichier Java complet, numerote, dont on peut surligner des lignes.

    L'indentation est conservee : chaque ligne est decalee d'autant de
    largeurs de caractere qu'elle a d'espaces en tete.
    """

    def __init__(self, source, size=12, line_height=0.27, numbered=True, color=INK):
        super().__init__()
        self.rows = []
        lines = source.strip("\n").split("\n")
        char = mono("M" * 20, size=size).width / 20
        number_width = mono("00", size=size).width if numbered else 0
        x0 = 0.0
        texts = VGroup()
        for number, line in enumerate(lines, start=1):
            y = -number * line_height
            num = mono_line(f"{number:>2}" if numbered else "", size=size, color=MUTED)
            num.move_to([x0, y, 0], aligned_edge=RIGHT).shift(number_width * RIGHT)
            row = VGroup(num)
            stripped = line.lstrip(" ")
            if stripped:
                line_color = color[number - 1] if isinstance(color, list) else color
                body = mono_line(stripped, size=size, color=line_color)
                indent = len(line) - len(stripped)
                body.move_to([0, y, 0])
                body.set_x(
                    x0 + number_width + (0.25 if numbered else 0) + (indent - 1) * char,
                    direction=LEFT,
                )
                row.add(body)
            texts.add(row)
            self.rows.append(row)
        self.line_height = line_height
        self.char = char
        self.panel = RoundedRectangle(
            corner_radius=0.08,
            width=texts.width + 0.5,
            height=texts.height + 0.35,
            fill_color=PANEL,
            fill_opacity=1,
            stroke_color=RULE,
            stroke_width=1.5,
        ).move_to(texts)
        # Un fond par ligne, invisible tant que la ligne n'est pas surlignee.
        # On anime tout le panneau (`code.animate.focus(7)`) : le fond reste
        # ainsi dessine sous le texte, meme sur l'image figee qui suit.
        self.backs = VGroup()
        for row in self.rows:
            back = Rectangle(
                width=self.panel.width - 0.08,
                height=line_height,
                fill_color=HIGHLIGHT,
                fill_opacity=0,
                stroke_width=0,
            )
            back.move_to([self.panel.get_center()[0], row[0].get_center()[1], 0])
            self.backs.add(back)
        self.texts = texts
        self.add(self.panel, self.backs, texts)

    def span(self, number, start, end):
        """Position horizontale des caracteres [start, end[ de la ligne `number`."""
        body = self.rows[number - 1][1]
        left = body[1].get_left()[0]  # premier caractere visible, apres le caractere invisible
        return left + start * self.char, left + end * self.char

    def fade_lines(self, *numbers, opacity=0.3):
        """Estompe les lignes donnees, sans faire reapparaitre le caractere invisible."""
        for n in numbers:
            row = self.rows[n - 1]
            if len(row) > 1:
                for glyph in row[1][1:]:
                    glyph.set_opacity(opacity)
        return self

    def focus(self, *numbers):
        """Surligne les lignes donnees (1 = premiere) et eteint les autres."""
        for index, back in enumerate(self.backs, start=1):
            back.set_fill(opacity=1 if index in numbers else 0)
        return self


class Console(VGroup):
    """Une console qui affiche des lignes, exactement comme la vraie."""

    def __init__(self, width, lines=4, size=19, line_height=0.34):
        super().__init__()
        self.size = size
        self.line_height = line_height
        self.title = sans("Console", size=18, color=MUTED)
        self.box = RoundedRectangle(
            corner_radius=0.08,
            width=width,
            height=lines * line_height + 0.3,
            fill_color=WHITE,
            fill_opacity=1,
            stroke_color=INK,
            stroke_width=1.5,
        )
        self.title.next_to(self.box, UP, buff=0.08).align_to(self.box, LEFT)
        self.printed = VGroup()
        self.add(self.box, self.title, self.printed)

    def next_line(self, text, color=INK):
        line = mono_line(text, size=self.size, color=color)
        top = self.box.get_top()[1] - 0.15 - self.line_height / 2
        y = top - len(self.printed) * self.line_height
        line.move_to([0, y, 0]).align_to(self.box, LEFT).shift(0.1 * RIGHT)
        self.printed.add(line)
        return line


class SequenceDiagram(VGroup):
    """Diagramme de sequence a la maniere du support : appel, valeur, exception."""

    def __init__(self, names, xs, top=3.2, bottom=-2.45):
        super().__init__()
        self.x = {}
        self.heads = VGroup()
        self.lifelines = VGroup()
        for name, x in zip(names, xs):
            label = mono(name, size=14)
            head = RoundedRectangle(
                corner_radius=0.06,
                width=label.width + 0.3,
                height=0.5,
                fill_color=WHITE,
                fill_opacity=1,
                stroke_color=INK,
                stroke_width=2,
            ).move_to([x, top, 0])
            label.move_to(head)
            life = DashedLine(
                [x, top - 0.25, 0],
                [x, bottom, 0],
                color=MUTED,
                stroke_width=1.5,
                dash_length=0.08,
            )
            self.x[name] = x
            self.heads.add(VGroup(head, label))
            self.lifelines.add(life)
        self.add(self.lifelines, self.heads)
        self.y = top - 0.75
        self.step = 0.6

    def _row(self):
        y = self.y
        self.y -= self.step
        return y

    def call(self, a, b, label):
        y = self._row()
        line = Line([self.x[a], y, 0], [self.x[b], y, 0], color=CALL, stroke_width=4)
        line.add_tip(tip_length=0.18, tip_width=0.16)
        text = mono(label, size=14, color=CALL).next_to(line, UP, buff=0.06)
        return VGroup(line, text)

    def value(self, a, b, label):
        y = self._row()
        line = DashedLine(
            [self.x[a], y, 0], [self.x[b], y, 0], color=INK, stroke_width=3,
            dash_length=0.12,
        )
        line.add_tip(tip_length=0.18, tip_width=0.16)
        text = mono(label, size=14, color=INK).next_to(line, UP, buff=0.06)
        return VGroup(line, text)

    def exception(self, a, b, label="NumberFormatException"):
        y = self._row()
        end = [self.x[b], y, 0]
        line = DashedLine(
            [self.x[a], y, 0], end, color=EXC, stroke_width=4, dash_length=0.12
        )
        s = 0.13
        cross = VGroup(
            Line([end[0] - s, y - s, 0], [end[0] + s, y + s, 0], color=EXC, stroke_width=5),
            Line([end[0] - s, y + s, 0], [end[0] + s, y - s, 0], color=EXC, stroke_width=5),
        )
        text = mono(label, size=13, color=EXC).next_to(line, UP, buff=0.16)
        return VGroup(line, cross, text)

    def note(self, over, text, color=INK):
        y = self._row()
        label = sans(text, size=16, color=color)
        box = Rectangle(
            width=label.width + 0.3, height=0.42, fill_color=WHITE,
            fill_opacity=1, stroke_color=color, stroke_width=1.5,
        )
        group = VGroup(box, label)
        group.move_to([self.x[over], y, 0])
        label.move_to(box)
        if group.get_right()[0] > 6.85:
            group.shift((group.get_right()[0] - 6.85) * LEFT)
        return group


class NarratedScene(Scene):
    """Une scene dont chaque etape est un segment de narration sous-titre."""

    VIDEO = ""

    def setup(self):
        self.segments = load_segments(self.VIDEO)
        rule = Line([-8, CAPTION_TOP, 0], [8, CAPTION_TOP, 0], color=RULE, stroke_width=1.5)
        band = Rectangle(
            width=16, height=4 + CAPTION_TOP, fill_color=WHITE, fill_opacity=1,
            stroke_width=0,
        ).next_to(rule, DOWN, buff=0)
        self.caption_band = VGroup(band, rule)
        self.add(self.caption_band)

    def caption(self, text):
        label = Paragraph(
            *text.split("\n"), font=SANS, font_size=28, color=INK,
            alignment="center", line_spacing=0.8,
        )
        band_center = (CAPTION_TOP - 4) / 2
        label.move_to([0, band_center, 0])
        return label

    def say(self, key, *animations, run_time=1.2, gap=0.35):
        """Joue le segment `key` : son, sous-titres et animations en parallele."""
        segment = self.segments[key]
        duration = segment["duration"]
        self.add_sound(str(BUILD / self.VIDEO / f"{key}.wav"))
        chunks = caption_chunks(segment["text"])
        total = sum(len(c) for c in chunks)
        for index, chunk in enumerate(chunks):
            share = duration * len(chunk) / total
            label = self.caption(chunk)
            self.add(label)
            if index == 0 and animations:
                rt = min(run_time, share)
                self.play(*animations, run_time=rt)
                self.wait(max(share - rt, 0.01))
            else:
                self.wait(share)
            self.remove(label)
        self.wait(gap)

    def title_card(self, title, subtitle):
        t = sans(title, size=48, weight="BOLD")
        s = sans(subtitle, size=28, color=MUTED).next_to(t, DOWN, buff=0.3)
        return VGroup(t, s).move_to([0, 0.6, 0])
