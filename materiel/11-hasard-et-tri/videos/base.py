"""Scène de base des vidéos de tri : table de cartes, marqueurs, phrases.

Deux versions d'une même vidéo, réglées par la variable d'environnement
VIDEO_TEXT : 1 = avec texte (support de cours), 0 = sans texte (diapositives).
Les deux versions jouent exactement les mêmes animations, la phrase est
seulement invisible dans la seconde : elles ont le même nombre d'images. Les
indices, les marqueurs (i, j, min, pivot, frontière), les bords, les rayures
et les coches restent dans les deux versions : ce sont des signaux, pas de la
narration.

Chaque pas (beat) joue d'abord son action, en effaçant dans le même temps la
phrase précédente, puis affiche la phrase qui décrit l'état visible : une
phrase ne reste jamais à l'écran pendant l'action suivante.
"""
import os

import manimpango
import numpy as np
from manim import (
    BOLD, DOWN, FadeIn, FadeOut, Line, MoveToTarget, Scene, Text, Triangle,
    UpdateFromAlphaFunc, VGroup, WHITE,
)

from cards import BLUE, CARD_H, CARD_W, CARD_Y, Card, DIM, FONT, INK, STEP

if FONT not in manimpango.list_fonts():
    raise SystemExit(f"Police absente : {FONT}. Pango la remplacerait sans prévenir.")

WITH_TEXT = os.environ.get("VIDEO_TEXT", "1") == "1"
LIFT = 0.28                          # carte en jeu : un peu soulevée
HIGH = CARD_Y + LIFT + CARD_H + 0.15  # passe au-dessus d'une carte soulevée
INDEX_Y = CARD_Y - CARD_H / 2 - 0.38
MARKER_Y = INDEX_Y - 0.62
ROW = 0.78
CAPTION_Y = MARKER_Y - ROW - 0.95
BRACKET_Y = CARD_Y - CARD_H / 2 - 0.13
CAPTION_SIZE = 34                    # corps fixe : environ 48 px en 1080p
LABEL_SIZE = 30
INDEX_SIZE = 26
MAX_WIDTH = 12.8                     # zone sûre du titre : 90 % de la largeur
SPEED_DETAILED = 3.0                 # unités par seconde, en moyenne
SPEED_FAST = 4.5


def slot_x(k, n=8):
    return (k - (n - 1) / 2) * STEP


def reading_time(sentence):
    """0,8 s, plus 0,25 s par mot (soit 240 mots par minute au plus, pour des
    phrases courtes qu'on peut aussi mettre en pause)."""
    return 0.8 + 0.25 * len(sentence.split())


def caption(sentence):
    text = Text(sentence, font=FONT, color=INK, font_size=CAPTION_SIZE)
    if text.width > MAX_WIDTH:
        raise ValueError(f"Phrase trop longue ({text.width:.1f}) : {sentence}")
    return text.move_to([0, CAPTION_Y, 0])


class Marker(VGroup):
    """Un triangle qui pointe vers une carte, avec le nom de la variable."""

    def __init__(self, name, color, **kw):
        super().__init__(**kw)
        tri = Triangle(fill_color=color, fill_opacity=1, stroke_width=0)
        tri.scale_to_fit_width(0.32)
        label = Text(name, font=FONT, weight=BOLD, color=color, font_size=LABEL_SIZE)
        self.add(tri, label)
        self.arrange(DOWN, buff=0.08)
        self.shown = False


def corner_path(start, end, top, radius=0.45, samples=240):
    """Monter, traverser, descendre, coins arrondis : un seul chemin,
    paramétré par la longueur parcourue (vitesse régulière, aucun arrêt)."""
    (x0, y0), (x1, y1) = start, end
    sign = 1 if x1 > x0 else -1
    r = min(radius, abs(x1 - x0) / 2, top - max(y0, y1))
    pts = [(x0, y0), (x0, top - r)]
    for a in np.linspace(np.pi, np.pi / 2, 12) if sign > 0 else np.linspace(0, np.pi / 2, 12):
        pts.append((x0 + sign * r + r * np.cos(a), top - r + r * np.sin(a)))
    pts.append((x1 - sign * r, top))
    for a in np.linspace(np.pi / 2, 0, 12) if sign > 0 else np.linspace(np.pi / 2, np.pi, 12):
        pts.append((x1 - sign * r + r * np.cos(a), top - r + r * np.sin(a)))
    pts.append((x1, y1))
    pts = np.array(pts)
    seg = np.linalg.norm(np.diff(pts, axis=0), axis=1)
    cum = np.concatenate([[0], np.cumsum(seg)])
    total = cum[-1]
    # Fraction du chemin où commence et finit la traversée horizontale.
    rise = (top - r - y0) + (np.pi * r / 2)
    across = abs(x1 - x0) - 2 * r

    def at(s):
        d = s * total
        k = min(np.searchsorted(cum, d, side="right") - 1, len(seg) - 1)
        t = 0 if seg[k] == 0 else (d - cum[k]) / seg[k]
        p = pts[k] + t * (pts[k + 1] - pts[k])
        return np.array([p[0], p[1], 0])

    return at, total, rise / total, (rise + across) / total


class SortScene(Scene):
    hand = [7, 3, 5, 2, 8, 4, 6, 9]

    def setup(self):
        self.camera.background_color = WHITE
        self.cards = [Card(r) for r in self.hand]
        for k, c in enumerate(self.cards):
            c.move_to([slot_x(k), CARD_Y, 0])
        self.indices = VGroup(*[
            Text(str(k), font=FONT, color=DIM, font_size=INDEX_SIZE)
            .move_to([slot_x(k), INDEX_Y, 0]) for k in range(len(self.hand))])
        self.caption_mob = None
        self.add(*self.cards, self.indices)

    # --- le pas élémentaire ----------------------------------------------
    def beat(self, *anims, sentence=None, run_time=0.4, extra=0.0, hold=0.0):
        """Joue les animations ; si une phrase suit, l'ancienne s'efface
        pendant l'action, puis la nouvelle s'affiche le temps d'être lue."""
        anims = [a for a in anims if a is not None]
        if sentence is not None and self.caption_mob is not None:
            anims.append(FadeOut(self.caption_mob))
            self.caption_mob = None
        if anims:
            self.play(*anims, run_time=run_time)
        if isinstance(sentence, list):
            first, *rest = sentence
            self.show_caption(first, extra)
            for more in rest:
                self.beat(sentence=more, run_time=0.2, extra=extra)
        elif sentence is not None:
            self.show_caption(sentence, extra)
        if hold:
            self.wait(hold)

    def show_caption(self, sentence, extra):
        new = caption(sentence)
        if not WITH_TEXT:
            new.set_opacity(0)
        self.play(FadeIn(new), run_time=0.2)
        self.caption_mob = new
        self.wait(max(reading_time(sentence) + extra - 0.2, 0.3))

    def clear_caption(self, run_time=0.3):
        if self.caption_mob is not None:
            self.play(FadeOut(self.caption_mob), run_time=run_time)
            self.caption_mob = None
        else:
            self.wait(run_time)

    # --- animations (rendues, pas jouées) --------------------------------
    def styles(self, changes):
        """changes : liste de (place, état). Une carte en jeu se soulève un
        peu : la position est un troisième indice, après le bord et les
        rayures."""
        anims = []
        for k, state in changes:
            c = self.cards[k]
            if c.state == state:
                continue
            c.generate_target()
            c.target.apply_state(state)
            # MoveToTarget copie l'apparence, pas les attributs Python.
            c.state = state
            y = CARD_Y + (LIFT if state == "selected" else 0)
            c.target.move_to([slot_x(k), y, 0])
            anims.append(MoveToTarget(c))
        return anims

    def move_marker(self, marker, k, row=0):
        target = np.array([slot_x(k), MARKER_Y - row * ROW, 0])
        if not marker.shown:
            marker.move_to(target)
            marker.set_opacity(0)
            if marker not in self.mobjects:
                self.add(marker)
            marker.shown = True
            return marker.animate.set_opacity(1)
        if np.allclose(marker.get_center(), target):
            return None
        return marker.animate.move_to(target)

    def hide_markers(self, *markers):
        anims = []
        for m in markers:
            if m.shown:
                anims.append(m.animate.set_opacity(0))
                m.shown = False
        return anims

    def swap(self, a, b, fast=False):
        """Échange les cartes des places a et b, en un seul mouvement : celle
        de gauche monte, passe par-dessus et redescend ; l'autre glisse en
        ligne droite pendant la traversée. Les trajectoires ne se croisent
        jamais. Durée calculée sur la distance : vitesse bornée."""
        if a == b:
            return
        if a > b:
            a, b = b, a
        ca, cb = self.cards[a], self.cards[b]
        ya, yb = ca.get_center()[1], cb.get_center()[1]
        at, length, p1, p2 = corner_path((slot_x(a), ya), (slot_x(b), ya), HIGH)
        start_b = np.array([slot_x(b), yb, 0])
        end_b = np.array([slot_x(a), yb, 0])

        def move_b(m, alpha):
            s = np.clip((alpha - p1) / (p2 - p1), 0, 1)
            s = s * s * (3 - 2 * s)
            m.move_to(start_b + s * (end_b - start_b))

        run_time = max(length / (SPEED_FAST if fast else SPEED_DETAILED), 0.9)
        self.play(UpdateFromAlphaFunc(ca, lambda m, alpha: m.move_to(at(alpha))),
                  UpdateFromAlphaFunc(cb, move_b), run_time=run_time)
        self.cards[a], self.cards[b] = cb, ca

    def bracket(self, first, last):
        """Trait bleu sous les places first à last : la partie en cours."""
        left = slot_x(first) - CARD_W / 2
        right = slot_x(last) + CARD_W / 2
        return VGroup(
            Line([left, BRACKET_Y, 0], [right, BRACKET_Y, 0], stroke_width=8, color=BLUE),
            Line([left, BRACKET_Y, 0], [left, BRACKET_Y + 0.16, 0], stroke_width=8, color=BLUE),
            Line([right, BRACKET_Y, 0], [right, BRACKET_Y + 0.16, 0], stroke_width=8, color=BLUE),
        )
