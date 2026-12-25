"""Événements pas à pas des trois tris, et les phrases qui les disent.

Une seule source pour l'animation et pour l'alternative textuelle publiée sous
chaque vidéo (WCAG 1.2.1) : la vidéo affiche les phrases de sentence(), la
description les reprend toutes, dans le même ordre. Les algorithmes suivent
exactement le code Java du support : la sélection et le tri rapide échangent
toujours, même une carte avec elle-même ; le tri à bulles fait tous ses
passages.

    python3 steps.py            # les trois descriptions, en Markdown
    python3 steps.py quick      # une seule
"""
import sys

HAND = [7, 3, 5, 2, 8, 4, 6, 9]


def selection_events(values):
    v = list(values)
    ev = []
    n = len(v)
    for i in range(n - 1):
        ev.append(("pass", i))
        m = i
        ev.append(("min", m, v[m]))
        for j in range(i + 1, n):
            smaller = v[j] < v[m]
            ev.append(("compare", j, m, v[j], v[m], smaller))
            if smaller:
                m = j
        ev.append(("swap", i, m, v[i], v[m]))
        v[i], v[m] = v[m], v[i]
        ev.append(("final", i, list(v)))
    ev.append(("final", n - 1, list(v)))
    ev.append(("done", list(v)))
    return ev


def bubble_events(values):
    v = list(values)
    ev = []
    n = len(v)
    for i in range(n - 1):
        ev.append(("pass", i, (n - 1) - i))
        swaps = 0
        for j in range((n - 1) - i):
            bigger = v[j] > v[j + 1]
            ev.append(("compare", j, j + 1, v[j], v[j + 1], bigger))
            if bigger:
                ev.append(("swap", j, j + 1, v[j], v[j + 1]))
                v[j], v[j + 1] = v[j + 1], v[j]
                swaps += 1
        ev.append(("endpass", i, swaps))
        ev.append(("final", (n - 1) - i, list(v)))
    ev.append(("final", 0, list(v)))
    ev.append(("done", list(v)))
    return ev


def quick_events(values):
    """Partition de Lomuto, pivot = première carte, end exclu."""
    v = list(values)
    ev = []
    first = [True]

    def sort(start, end):
        if (end - start) > 1:
            pivot = v[start]
            ev.append(("part", start, end, pivot))
            border = start
            ev.append(("border", border, first[0]))
            for j in range(start + 1, end):
                smaller = v[j] < pivot
                ev.append(("compare", j, border, v[j], pivot, smaller))
                if smaller:
                    border += 1
                    ev.append(("swap", border, j, v[border], v[j]))
                    v[border], v[j] = v[j], v[border]
            ev.append(("pivot", start, border, pivot))
            v[start], v[border] = v[border], v[start]
            ev.append(("final", border, list(v)))
            ev.append(("split", start, border, end, pivot, first[0]))
            first[0] = False
            sort(start, border)
            sort(border + 1, end)
        elif (end - start) == 1:
            ev.append(("single", start, v[start]))

    sort(0, len(v))
    ev.append(("done", list(v)))
    return ev


EVENTS = {"selection": selection_events, "bubble": bubble_events,
          "quick": quick_events}

TITLES = {"selection": "Tri par sélection", "bubble": "Tri à bulles",
          "quick": "Tri rapide"}


def hand_text(v):
    return " ".join(str(x) for x in v)


def sentence(algo, e, detailed=True):
    """La phrase d'un événement, ou None. detailed=False : version courte des
    passages rapides de la vidéo (None pour ce qui n'y est pas dit)."""
    kind = e[0]
    if algo == "selection":
        if kind == "pass":
            i = e[1]
            return f"Passage {i + 1} : on cherche la plus petite à partir de la place {i}."
        if kind == "min" and detailed:
            return f"Pour l'instant, la plus petite carte est le {e[2]}."
        if kind == "compare" and detailed:
            _, j, m, vj, vm, smaller = e
            if smaller:
                return f"{vj} < {vm} : le {vj} devient la plus petite carte."
            return f"{vj} > {vm} : on garde le {vm}."
        if kind == "swap":
            _, i, m, vi, vm = e
            if i == m:
                return f"Le {vi} s'échange avec lui-même : rien ne change."
            if detailed:
                return f"On échange le {vm} et le {vi}."
        if kind == "final":
            k, v = e[1], e[2]
            if k == len(v) - 1:
                return f"La dernière carte, le {v[k]}, est forcément à sa place."
            if detailed:
                return f"Le {v[k]} est à sa place définitive. On n'y touchera plus."
    if algo == "bubble":
        if kind == "pass":
            i, last = e[1], e[2]
            if i == 0:
                return "Passage 1 : on compare les voisines, de gauche à droite."
            return f"Passage {i + 1} : on compare les voisines, jusqu'à la place {last}."
        if kind == "compare" and detailed:
            _, a, b, va, vb, bigger = e
            return f"{va} > {vb} : on les échange." if bigger else \
                f"{va} < {vb} : on n'y touche pas."
        if kind == "endpass" and e[2] == 0:
            return ["Aucun échange pendant ce passage.", "Le tri continue quand même."]
        if kind == "final":
            k, v = e[1], e[2]
            if k == 0:
                return f"La première carte, le {v[0]}, est forcément à sa place."
            if detailed:
                return f"Le {v[k]} est arrivé au bout : à sa place définitive."
    if algo == "quick":
        if kind == "part":
            _, start, end, pivot = e
            return [f"On partage les places {start} à {end - 1}.",
                    f"Le pivot est la première carte, le {pivot}."]
        if kind == "border" and e[2]:
            return ["La frontière : la dernière carte plus petite que le pivot.",
                    "Au départ, c'est le pivot lui-même."]
        if kind == "compare" and detailed:
            _, j, border, vj, pivot, smaller = e
            if smaller:
                return f"{vj} < {pivot} : la frontière avance d'une place."
            return f"{vj} > {pivot} : le {vj} reste de l'autre côté."
        if kind == "swap" and detailed:
            _, border, j, vb, vj = e
            if border == j:
                return f"Le {vj} s'échange avec lui-même : rien ne change."
            return f"On échange le {vj} et le {vb} : le {vj} passe du bon côté."
        if kind == "pivot":
            _, start, border, pivot = e
            if start == border:
                return f"Le pivot {pivot} est déjà à la frontière."
            return "On échange le pivot et la carte de la frontière."
        if kind == "final":
            return f"Le {e[2][e[1]]} est à sa place définitive."
        if kind == "split" and e[5]:
            pivot = e[4]
            return [f"À gauche du {pivot}, les plus petites. À droite, les plus grandes.",
                    "On partage chaque côté de la même façon."]
        if kind == "single":
            return f"Le {e[2]} est seul de son côté : il est à sa place."
    if kind == "done":
        return "Les huit cartes sont triées."
    return None


def describe(algo, values=HAND):
    """Description pas à pas, en Markdown : toutes les phrases de la vidéo,
    détaillées, plus l'ordre des cartes à la fin de chaque passage."""
    out = [f"Au départ, les cartes sont dans cet ordre : {hand_text(values)}.", ""]
    line = []

    def flush():
        if line:
            out.append("- " + " ".join(line))
            line.clear()

    for e in EVENTS[algo](values):
        kind = e[0]
        if kind in ("pass", "part", "single") or (kind == "final" and (
                (algo == "selection" and e[1] == len(values) - 1)
                or (algo == "bubble" and e[1] == 0))):
            flush()
        if kind == "done":
            flush()
            out.append("")
            out.append(f"{sentence(algo, e)} À la fin : {hand_text(e[1])}.")
            continue
        s = sentence(algo, e, detailed=True)
        if isinstance(s, list):
            s = " ".join(s)
        if s:
            if kind in ("pass", "part"):
                head, _, rest = s.partition(" : ") if algo != "quick" else (s, "", "")
                s = f"**{head}** : {rest}" if rest else f"**{s}**"
            line.append(s)
        last_word = {"selection": len(values) - 1, "bubble": 0}.get(algo)
        if kind == "final" and e[1] != last_word:
            line.append(f"Cartes : {hand_text(e[2])}.")
    flush()
    return "\n".join(out)


# Un signe qui commencerait une ligne de Markdown en change le sens : `:` fait
# une liste de définitions, `>` une citation, `-`, `+`, `*` ou `1.` une liste.
# On le colle au mot qui le précède.
GLUED = {":", ">", "<", "=", "-", "+", "*", "1.", "1)"}


def wrap_line(line, width, first, rest):
    """Replie une ligne de Markdown sans jamais mettre un signe de GLUED en
    tête de ligne. `first` préfixe la première ligne, `rest` les suivantes."""
    units = []
    for word in line.split(" "):
        if units and word in GLUED:
            units[-1] += " " + word
        else:
            units.append(word)
    lines, current = [], first + units[0]
    for unit in units[1:]:
        if len(current) + 1 + len(unit) > width:
            lines.append(current)
            current = rest + unit
        else:
            current += " " + unit
    lines.append(current)
    return lines


INTRO = ("Cette description dit, dans l'ordre, tout ce que la vidéo montre. Elle la "
         "remplace pour qui ne peut pas ou ne veut pas la regarder.")


def describe_block(algo, width=80, indent="    "):
    """La description, repliée à `width` colonnes et indentée pour un bloc
    `??? note` du support : c'est ce qui est collé sous chaque vidéo."""
    out = []
    for para in [INTRO, ""] + describe(algo).split("\n"):
        if para == "":
            out.append("")
        elif para.startswith("- "):
            out += wrap_line(para[2:], width, indent + "- ", indent + "  ")
        else:
            out += wrap_line(para, width, indent, indent)
    return "\n".join(out)


if __name__ == "__main__":
    for a in sys.argv[1:] or list(EVENTS):
        ev = EVENTS[a](HAND)
        comps = sum(1 for e in ev if e[0] == "compare")
        print(f"<!-- {TITLES[a]} : {comps} comparaisons -->")
        print(describe_block(a))
        print()
