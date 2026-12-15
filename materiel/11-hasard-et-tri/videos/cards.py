"""Cartes à jouer et table pour les vidéos de tri (Manim Community 0.22)."""
from manim import (
    BOLD, DOWN, LEFT, RIGHT, UP, Circle, Line, Polygon, RoundedRectangle, Text,
    Union, VGroup, VMobject, ManimColor,
)
import numpy as np

FONT = "Atkinson Hyperlegible"
INK = ManimColor("#1A1A1A")
DIM = ManimColor("#767676")
ORANGE = ManimColor("#C2410C")
GREEN = ManimColor("#047857")
BLUE = ManimColor("#0072B2")
PAPER = ManimColor("#FFFFFF")

CARD_W = 1.30
CARD_H = 1.82
GAP = 0.30
STEP = CARD_W + GAP
CARD_Y = 0.7


def spade(size=0.22, color=INK):
    """Pique dessiné avec des formes : aucune police de secours ne s'en mêle."""
    left = Circle(radius=0.3).move_to([-0.27, -0.08, 0])
    right = Circle(radius=0.3).move_to([0.27, -0.08, 0])
    top = Polygon([-0.555, -0.02, 0], [0, 0.72, 0], [0.555, -0.02, 0])
    stem = Polygon([0, -0.15, 0], [-0.2, -0.62, 0], [0.2, -0.62, 0])
    s = Union(left, right, top, stem)
    s.set_fill(color, opacity=1).set_stroke(width=0)
    s.scale_to_fit_height(size)
    return s


def stripes(width, height, color, spacing=0.2, stroke=4, opacity=0.7):
    """Rayures à 45 degrés, découpées au rectangle (approximation par segments)."""
    lines = VGroup()
    x0, x1 = -width / 2, width / 2
    y0, y1 = -height / 2, height / 2
    c = x0 - (y1 - y0)
    while c < x1:
        # droite y = x - c - y0 ... on paramètre par le point bas (c, y0)
        pts = []
        for t in np.linspace(0, y1 - y0, 2):
            pts.append((c + t, y0 + t))
        (ax, ay), (bx, by) = pts
        # découpe sur [x0, x1]
        if ax < x0:
            ay += x0 - ax
            ax = x0
        if bx > x1:
            by -= bx - x1
            bx = x1
        if ax < bx:
            lines.add(Line([ax, ay, 0], [bx, by, 0], stroke_width=stroke,
                           color=color, stroke_opacity=opacity))
        c += spacing
    return lines


def check_badge(radius=0.24):
    circle = Circle(radius=radius, color=GREEN, fill_color=GREEN,
                    fill_opacity=1, stroke_width=0)
    tick = VMobject(stroke_color=PAPER, stroke_width=6)
    tick.set_points_as_corners([[-0.5, 0.05, 0], [-0.15, -0.3, 0],
                                [0.5, 0.35, 0]])
    tick.set_fill(opacity=0)
    tick.scale(radius * 1.1).move_to(circle).shift([0, -0.01, 0])
    return VGroup(circle, tick)


class Card(VGroup):
    """Une carte de pique : rang au centre, pique aux deux coins."""

    def __init__(self, rank, **kw):
        super().__init__(**kw)
        self.rank = rank
        self.frame = RoundedRectangle(width=CARD_W, height=CARD_H,
                                      corner_radius=0.12, stroke_color=INK,
                                      stroke_width=3, fill_color=PAPER,
                                      fill_opacity=1)
        self.hatch = stripes(CARD_W - 0.06, CARD_H - 0.06, ORANGE)
        self.hatch.set_opacity(0)
        # Pastille blanche derrière le rang : les rayures ne le traversent pas.
        # Double bord du pivot (tri rapide) : une forme, pas seulement une couleur.
        self.inner = RoundedRectangle(width=CARD_W - 0.22, height=CARD_H - 0.22,
                                      corner_radius=0.08, stroke_color=BLUE,
                                      stroke_width=4, fill_opacity=0)
        self.inner.set_stroke(opacity=0)
        self.halo = RoundedRectangle(width=CARD_W * 0.66, height=CARD_H * 0.52,
                                     corner_radius=0.1, stroke_width=0,
                                     fill_color=PAPER, fill_opacity=1)
        self.halo.set_opacity(0)
        self.label = Text(str(rank), font=FONT, weight=BOLD, color=INK)
        self.label.scale_to_fit_height(0.72)
        self.corner_tl = spade(0.24)
        self.corner_tl.move_to(self.frame.get_corner(UP + LEFT) + np.array([0.21, -0.24, 0]))
        self.corner_br = spade(0.24)
        self.corner_br.move_to(self.frame.get_corner(DOWN + RIGHT) + np.array([-0.21, 0.24, 0]))
        self.badge = check_badge().move_to(self.frame.get_corner(UP + RIGHT) + np.array([-0.02, 0.02, 0]))
        self.badge.set_opacity(0)
        self.add(self.frame, self.inner, self.hatch, self.halo, self.label, self.corner_tl, self.corner_br, self.badge)

        self.state = "normal"
        self.apply_state("normal")

    def ink_parts(self):
        return VGroup(self.label, self.corner_tl, self.corner_br)

    def apply_state(self, state):
        """Règle l'apparence sans animation. États : normal, dim, selected,
        sorted, pivot.

        Jamais par la couleur seule : en jeu = bord épais orange + rayures +
        carte soulevée ; triée = bord épais vert + coche ; pivot = double bord
        bleu ; estompée = gris (contraste 4.5:1 conservé pour le rang).
        """
        self.state = state
        ink = DIM if state == "dim" else INK
        self.ink_parts().set_fill(ink, opacity=1).set_stroke(width=0)
        border = {"normal": (INK, 3), "dim": (DIM, 3), "selected": (ORANGE, 9),
                  "sorted": (GREEN, 9), "pivot": (BLUE, 9)}[state]
        self.frame.set_stroke(border[0], width=border[1], opacity=1)
        self.frame.set_fill(PAPER, opacity=1)
        self.inner.set_stroke(BLUE, width=4, opacity=1 if state == "pivot" else 0)
        self.inner.set_fill(opacity=0)
        on = state == "selected"
        self.hatch.set_stroke(ORANGE, opacity=0.7 if on else 0)
        self.halo.set_fill(PAPER, opacity=1 if on else 0)
        done = state == "sorted"
        self.badge[0].set_fill(GREEN, opacity=1 if done else 0).set_stroke(width=0)
        self.badge[1].set_stroke(PAPER, width=6, opacity=1 if done else 0)
        self.badge[1].set_fill(opacity=0)
        return self
