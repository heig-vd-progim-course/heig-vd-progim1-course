"""Les trois vidéos de tri, sur la main 7 3 5 2 8 4 6 9 de pique.

Chaque scène rejoue les événements de steps.py et affiche les phrases de
steps.sentence(), la même source que la description textuelle publiée sous
la vidéo. Le premier passage (le premier partage pour le tri rapide) est lent
et commenté phrase par phrase ; les suivants vont plus vite, avec une phrase
au début et à la fin. Moins de trois comparaisons par seconde, et un arrêt
sur l'état à chaque fin de passage.
"""
from manim import FadeIn, FadeOut

from base import Marker, SortScene
from cards import BLUE, INK, ORANGE
from steps import EVENTS, sentence

INTRO = "Huit cartes à trier, de la plus petite à la plus grande."
FAST = 0.4          # durée d'une comparaison rapide : 2,5 par seconde au plus
SLOW = 0.5
HOLD = 2.0          # arrêt sur l'état, fin d'un passage lent
HOLD_FAST = 1.2     # arrêt sur l'état, fin d'un passage rapide


class TriParSelection(SortScene):
    def construct(self):
        algo = "selection"
        n = len(self.hand)
        i_mark, j_mark, min_mark = Marker("i", BLUE), Marker("j", INK), Marker("min", ORANGE)
        self.wait(0.5)
        self.beat(sentence=INTRO)
        detailed = True
        for e in EVENTS[algo](self.hand):
            kind = e[0]
            if kind == "pass":
                detailed = e[1] == 0
            s = sentence(algo, e, detailed)
            if kind == "pass":
                self.beat(self.move_marker(i_mark, e[1]), sentence=s)
            elif kind == "min":
                m = e[1]
                self.beat(self.move_marker(min_mark, m, row=1),
                          *self.styles([(m, "selected")]), sentence=s)
            elif kind == "compare":
                _, j, m, vj, vm, smaller = e
                anims = [self.move_marker(j_mark, j)]
                if smaller:
                    anims += self.styles([(m, "normal"), (j, "selected")])
                    anims.append(self.move_marker(min_mark, j, row=1))
                self.beat(*anims, sentence=s, run_time=SLOW if detailed else FAST,
                          extra=-0.3)
            elif kind == "swap":
                _, i, m, vi, vm = e
                self.beat(*self.hide_markers(j_mark, min_mark), sentence=s, run_time=0.3)
                self.swap(i, m, fast=not detailed)
            elif kind == "final":
                k = e[1]
                anims = self.styles([(k, "sorted")])
                if k == n - 1:
                    anims += self.hide_markers(i_mark)
                    self.beat(*anims, sentence=s)
                else:
                    self.beat(*anims, sentence=s, hold=HOLD if detailed else HOLD_FAST)
            elif kind == "done":
                self.beat(sentence=s, extra=2.0)
                self.clear_caption()


class TriABulles(SortScene):
    def construct(self):
        algo = "bubble"
        j_mark = Marker("j", INK)
        self.wait(0.5)
        self.beat(sentence=INTRO)
        detailed = True
        window = set()
        for e in EVENTS[algo](self.hand):
            kind = e[0]
            if kind == "pass":
                detailed = e[1] == 0
            s = sentence(algo, e, detailed)
            if kind == "pass":
                self.beat(sentence=s)
            elif kind == "compare":
                _, a, b, va, vb, bigger = e
                want = {a, b}
                # Fenêtre glissante : la carte commune reste en jeu, aucune
                # carte ne s'éteint pour se rallumer aussitôt.
                changes = [(k, "normal") for k in sorted(window - want)]
                changes += [(k, "selected") for k in sorted(want - window)]
                window = want
                self.beat(self.move_marker(j_mark, a), *self.styles(changes),
                          sentence=s, run_time=SLOW if detailed else FAST, extra=-0.3)
            elif kind == "swap":
                self.swap(e[1], e[2], fast=not detailed)
            elif kind == "endpass":
                if s:
                    self.beat(sentence=s)
            elif kind == "final":
                k = e[1]
                changes = [(x, "normal") for x in sorted(window) if x != k]
                changes.append((k, "sorted"))
                window = set()
                anims = self.styles(changes) + self.hide_markers(j_mark)
                if k == 0:
                    self.beat(*anims, sentence=s)
                else:
                    self.beat(*anims, sentence=s, hold=HOLD if detailed else HOLD_FAST)
            elif kind == "done":
                self.beat(sentence=s, extra=2.0)
                self.clear_caption()


class TriRapide(SortScene):
    def construct(self):
        algo = "quick"
        n = len(self.hand)
        pivot_mark, border_mark, j_mark = (Marker("pivot", BLUE),
                                           Marker("border", BLUE), Marker("j", INK))
        self.wait(0.5)
        self.beat(sentence=INTRO)
        bar = None
        current = None          # place de la carte comparée (en jeu)
        self_swap_said = False
        detailed = True

        def range_styles(start, end, pivot_at=None):
            changes = []
            for k in range(n):
                if self.cards[k].state == "sorted":
                    continue
                if start <= k < end:
                    changes.append((k, "pivot" if k == pivot_at else "normal"))
                else:
                    changes.append((k, "dim"))
            return self.styles(changes)

        def bar_to(first, last):
            nonlocal bar
            new = self.bracket(first, last)
            if bar is None:
                bar = new
                return FadeIn(bar)
            return bar.animate.become(new)

        for e in EVENTS[algo](self.hand):
            kind = e[0]
            if kind == "part":
                detailed = (e[1], e[2]) == (0, n)
            s = sentence(algo, e, detailed)
            if kind == "part":
                _, start, end, pivot = e
                self.beat(bar_to(start, end - 1), *range_styles(start, end, start),
                          self.move_marker(pivot_mark, start), sentence=s, run_time=0.6)
            elif kind == "border":
                self.beat(self.move_marker(border_mark, e[1], row=1), sentence=s)
            elif kind == "compare":
                _, j, border, vj, pivot, smaller = e
                changes = [(current, "normal")] if current is not None else []
                changes.append((j, "selected"))
                current = j
                self.beat(self.move_marker(j_mark, j), *self.styles(changes),
                          sentence=s, run_time=SLOW if detailed else FAST, extra=-0.3)
            elif kind == "swap":
                _, border, j, vb, vj = e
                if border == j:
                    # Commenté une fois ; la description le dit à chaque fois.
                    s = s if not self_swap_said else None
                    self_swap_said = self_swap_said or s is not None
                self.beat(self.move_marker(border_mark, border, row=1), sentence=s,
                          run_time=0.35 if detailed else FAST)
                self.swap(border, j, fast=not detailed)
                current = border
            elif kind == "pivot":
                _, start, border, pivot = e
                anims = self.hide_markers(j_mark, pivot_mark, border_mark)
                if current is not None:
                    anims += self.styles([(current, "normal")])
                    current = None
                self.beat(*anims, sentence=s, run_time=0.3)
                self.swap(start, border, fast=not detailed)
            elif kind == "final":
                self.beat(*self.styles([(e[1], "sorted")]),
                          hold=HOLD if detailed else HOLD_FAST)
            elif kind == "split":
                if s:
                    self.beat(sentence=s, extra=0.5)
            elif kind == "single":
                k = e[1]
                self.beat(bar_to(k, k), *range_styles(k, k + 1),
                          sentence=s, run_time=0.5)
                self.beat(*self.styles([(k, "sorted")]), hold=0.6)
            elif kind == "done":
                self.beat(FadeOut(bar), sentence=s, extra=2.0)
                self.clear_caption()
