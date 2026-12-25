"""Images fixes des six niveaux de Thealivery, avec le pack Ninja Adventure (CC0).

Usage : python3 generer.py "<dossier Ninja Adventure - Asset Pack>" <dossier de sortie>
Le pack n'est pas dans le dépôt : https://pixel-boy.itch.io/ninja-adventure-asset-pack
Il faut Pillow (pip install pillow).

Une intersection ou une rue occupe 3 x 3 tuiles de 16 pixels. Les rues font
toute la largeur de leur case ; entre elles, des pâtés d'herbe avec du décor.
Les choix au hasard (maisons, obstacles, décor) dépendent du nom du niveau et
de sa grille : une image se régénère toujours à l'identique, et le jeu dessine
la même.
"""
import os, sys
from PIL import Image, ImageDraw

# Le dossier du pack : premier argument, ou variable d'environnement NINJA_PACK
# quand le module est importé par un autre script
P = sys.argv[1] if __name__ == "__main__" else os.environ["NINJA_PACK"]
TS = os.path.join(P, "Backgrounds", "Tilesets")
T, CELL, MARGIN, ZOOM = 16, 3, 1, 3   # tuile, tuiles par case, cases de marge, agrandissement

def sheet(name):
    return Image.open(os.path.join(TS, name)).convert("RGBA")
FLOOR, HOUSE, WATER, HOLE, NATURE = (sheet(n) for n in ["TilesetFloor.png", "TilesetHouse.png", "TilesetWater.png", "TilesetHole.png", "TilesetNature.png"])
def tile(img, c, r, w=1, h=1):
    return img.crop((c * T, r * T, (c + w) * T, (r + h) * T))

# Chemin de terre sur herbe foncée (bloc de droite de TilesetFloor, lignes 7 à 10)
GRASS = tile(FLOOR, 11, 12)
GRASS_DETAILS = [tile(FLOOR, c, 12) for c in (12, 13, 14, 15)]
PATH = {  # clé : (haut, droite, bas, gauche) ont-ils de la terre ?
    (1, 1, 1, 1): (12, 8), (0, 1, 1, 1): (12, 7), (1, 1, 0, 1): (12, 9), (1, 0, 1, 1): (13, 8), (1, 1, 1, 0): (11, 8),
    (0, 1, 1, 0): (11, 7), (0, 0, 1, 1): (13, 7), (1, 1, 0, 0): (11, 9), (1, 0, 0, 1): (13, 9),
    (1, 0, 1, 0): (14, 8), (0, 1, 0, 1): (12, 10), (0, 0, 1, 0): (14, 7), (1, 0, 0, 0): (14, 9),
    (0, 1, 0, 0): (11, 10), (0, 0, 0, 1): (13, 10), (0, 0, 0, 0): (14, 10),
}
INNER = {"br": (16, 8), "bl": (17, 8), "tr": (16, 9), "tl": (17, 9)}  # coin d'herbe dans la terre

HOUSES = [tile(HOUSE, 16, 0, 3, 3), tile(HOUSE, 23, 0, 3, 3), tile(HOUSE, 26, 0, 3, 3)]  # boutique, pierre, pignon orange
# Les maisons sont remontées de deux tuiles : elles bordent la rue, leur porte
# ouvre sur l'intersection, où une dalle marque l'endroit où livrer
HOUSE_SHIFT = 2
def _doorstep():
    """La dalle 3/15 du sol d'intérieur, sans son fond brun clair."""
    img = tile(sheet(os.path.join("Interior", "TilesetInteriorFloor.png")), 3, 15)
    img.putdata([(0, 0, 0, 0) if px[:3] == (200, 150, 107) else px for px in img.getdata()])
    return img
DOORSTEP = _doorstep()
# La mare n'existe que sur herbe claire : on lui applique la palette de l'herbe
# foncée, déduite des deux versions du même dessin dans TilesetFloor
def palette_swap():
    light, dark = tile(FLOOR, 0, 7, 11, 7), tile(FLOOR, 11, 7, 11, 7)
    mapping = {}
    for a, b in zip(light.getdata(), dark.getdata()):
        if a[3] and a != b:
            mapping.setdefault(a, b)
    return mapping
GRASS_MAP = palette_swap()
def recolor(img):
    out = img.copy()
    out.putdata([GRASS_MAP.get(px, px) for px in img.getdata()])
    return out
POND = recolor(tile(WATER, 0, 6, 3, 3))
PIT = tile(HOLE, 0, 0, 3, 3)
LEAF = Image.open(os.path.join(P, "Items", "Food", "TeaLeaf.png")).convert("RGBA")
# Décor : quatre arbres (2 x 2), seulement aux croisements de la grille ; deux
# fleurs, une souche et deux touffes d'herbe haute, chacune sur une seule tuile.
# Les rochers ont été retirés.
TREES = [tile(NATURE, 0, 0, 2, 2), tile(NATURE, 2, 0, 2, 2), tile(NATURE, 14, 0, 2, 2), tile(NATURE, 6, 8, 2, 2)]
PLANTS = [tile(NATURE, 0, 11), tile(NATURE, 1, 11), tile(NATURE, 4, 8), tile(NATURE, 4, 10), tile(NATURE, 5, 10)]
TREE_CHANCE = 0.5   # la chance qu'un croisement porte un arbre
# La grille en tirets : une tuile par sens, deux tirets de 5 pixels, 2 de large
GRID_COLOR = (62, 112, 48, 255)
def _dashes(vertical):
    img = Image.new("RGBA", (T, T))
    for a in range(T):
        if a % 8 < 5:
            for b in (T // 2 - 1, T // 2):
                img.putpixel((b, a) if vertical else (a, b), GRID_COLOR)
    return img
GRID_V, GRID_H = _dashes(True), _dashes(False)
HERO = Image.open(os.path.join(P, "Actor", "Character", "Cavegirl", "SpriteSheet.png")).convert("RGBA")
HERO_COL = {">": 3, "<": 2, "^": 1, "v": 0}  # colonnes de la planche : bas, haut, gauche, droite

def parse(text):
    rows = [l.split() for l in text.strip().splitlines() if l.strip()]
    return rows

def is_house(tok):
    """Une maison : M, ou M1 à M9 quand elle commande des tasses."""
    return tok == "M" or (len(tok) == 2 and tok[0] == "M" and tok[1] in "123456789")

class SeededRandom:
    """Générateur au hasard reproductible, identique à celui du jeu
    (outils/thealivery/src/adaptateurs/random.ts) : FNV-1a pour la graine,
    mulberry32 pour les tirages. Le jeu dessine ainsi les mêmes quartiers
    que ce script, qui reste la référence du rendu."""
    M = 0xFFFFFFFF
    def __init__(self, seed_text):
        h = 0x811C9DC5
        for b in seed_text.encode("utf-8"):
            h = ((h ^ b) * 0x01000193) & self.M
        self.state = h
    def random(self):
        M = self.M
        self.state = (self.state + 0x6D2B79F5) & M
        t = self.state
        t = ((t ^ (t >> 15)) * (t | 1)) & M
        t = (t ^ ((t + (((t ^ (t >> 7)) * (t | 61)) & M)) & M)) & M
        return ((t ^ (t >> 14)) & M) / 4294967296
    def choice(self, items):
        return items[int(self.random() * len(items))]
    def randrange(self, start, stop):
        return start + int(self.random() * (stop - start))

def seed(level_id, rows):
    """La graine : l'identifiant du niveau et la grille, espaces normalisés."""
    return level_id + "\n" + "\n".join(" ".join(r) for r in rows)

def render(level_id, grid_text, min_cells_w=0, moving_parts=True, meta=None):
    """Dessine une rue. Sans les parties mobiles (Théa, feuilles), l'image sert de
    fond à la maquette interactive ; `meta`, un dictionnaire, reçoit alors le type
    de chaque obstacle ("mare" ou "trou")."""
    # Deux tirages séparés : changer le décor ne déplace pas les objets
    rows = parse(grid_text)
    rnd = SeededRandom(seed(level_id, rows))
    rnd_objects = SeededRandom(seed(level_id, rows) + ":objets")
    R, C = len(rows), len(rows[0])
    cells_w, cells_h = max((2 * C - 1) + 2 * MARGIN, min_cells_w), (2 * R - 1) + 2 * MARGIN
    W, H = cells_w * CELL, cells_h * CELL          # en tuiles
    img = Image.new("RGBA", (W * T, H * T))

    # Les obstacles sont tirés d'abord : leur case n'a pas de terre
    obstacles = {(r, c): rnd_objects.choice([POND, PIT]) for r, row in enumerate(rows) for c, tok in enumerate(row) if tok == "~"}
    houses = {(r, c): rnd_objects.choice(HOUSES) for r, row in enumerate(rows) for c, tok in enumerate(row) if is_house(tok)}

    # Masque de terre, en tuiles : intersections et rues. Une intersection qui
    # porte un obstacle reste en herbe : les rues qui y mènent finissent avant
    # lui, par un bout de chemin arrondi.
    dirt = [[0] * W for _ in range(H)]
    for gr in range(2 * R - 1):
        for gc in range(2 * C - 1):
            if gr % 2 == 1 and gc % 2 == 1:
                continue   # pâté d'herbe entre les rues
            if gr % 2 == 0 and gc % 2 == 0 and (gr // 2, gc // 2) in obstacles:
                continue   # obstacle : de l'herbe, pas de terre
            if gr % 2 != gc % 2:   # une rue : ses deux extrémités
                ends = [(gr // 2, (gc - 1) // 2), (gr // 2, (gc + 1) // 2)] if gr % 2 == 0 else [((gr - 1) // 2, gc // 2), ((gr + 1) // 2, gc // 2)]
                if all(e in obstacles for e in ends):
                    continue   # rue entre deux obstacles : elle ne mène nulle part
            for ty in range(CELL):
                for tx in range(CELL):
                    dirt[(gr + MARGIN) * CELL + ty][(gc + MARGIN) * CELL + tx] = 1
    at = lambda y, x: dirt[y][x] if 0 <= y < H and 0 <= x < W else 0

    # Sol : herbe, quelques détails, puis la terre avec ses bords
    for y in range(H):
        for x in range(W):
            img.paste(GRASS, (x * T, y * T))
            if not dirt[y][x] and rnd.random() < 0.12:
                img.alpha_composite(rnd.choice(GRASS_DETAILS), (x * T, y * T))
    for y in range(H):
        for x in range(W):
            if not dirt[y][x]:
                continue
            key = (at(y - 1, x), at(y, x + 1), at(y + 1, x), at(y, x - 1))
            c, r = PATH[key]
            if key == (1, 1, 1, 1):
                for corner, (dy, dx) in {"br": (1, 1), "bl": (1, -1), "tr": (-1, 1), "tl": (-1, -1)}.items():
                    if not at(y + dy, x + dx):
                        c, r = INNER[corner]
            img.alpha_composite(tile(FLOOR, c, r), (x * T, y * T))

    def cell_px(gr, gc):   # coin haut-gauche d'une case de la grille, en pixels
        return ((gc + MARGIN) * CELL * T, (gr + MARGIN) * CELL * T)

    # La grille en tirets, sur l'herbe seulement : ses lignes passent à mi-chemin
    # entre deux intersections, un pas va d'un carreau au suivant
    for y in range(H):
        for x in range(W):
            if not dirt[y][x]:
                if x % (2 * CELL) == 1:
                    img.alpha_composite(GRID_V, (x * T, y * T))
                if y % (2 * CELL) == 1:
                    img.alpha_composite(GRID_H, (x * T, y * T))

    # Décor dans les pâtés et dans la marge, sans toucher la terre
    # Les cases des obstacles sont réservées : pas de décor dessous
    taken = set()
    for (r, c) in obstacles:
        x0, y0 = (2 * c + MARGIN) * CELL, (2 * r + MARGIN) * CELL
        taken |= {(x0 + i, y0 + j) for i in range(CELL) for j in range(CELL)}
    # Et la place au-dessus des maisons, qui débordent de leur case
    for (r, c) in houses:
        x0, y0 = (2 * c + MARGIN) * CELL, (2 * r + MARGIN) * CELL - HOUSE_SHIFT
        taken |= {(x0 + i, y0 + j) for i in range(CELL) for j in range(HOUSE_SHIFT)}
    # Un arbre, ou pas, à chaque croisement : toujours une case d'herbe entière,
    # où l'arbre est centré, donc décalé d'une demi-tuile
    for y0 in range(0, H, 2 * CELL):
        for x0 in range(0, W, 2 * CELL):
            if rnd.random() < TREE_CHANCE:
                img.alpha_composite(rnd.choice(TREES), (x0 * T + T // 2, y0 * T + T // 2))
                taken |= {(x0 + i, y0 + j) for i in range(CELL) for j in range(CELL)}
    for _ in range(W * H // 11):
        plant = rnd.choice(PLANTS)
        x, y = rnd.randrange(0, W), rnd.randrange(0, H)
        if not dirt[y][x] and (x, y) not in taken:
            img.alpha_composite(plant, (x * T, y * T))
            taken.add((x, y))

    # Objets et Théa sur les intersections
    for r, row in enumerate(rows):
        for c, tok in enumerate(row):
            px, py = cell_px(2 * r, 2 * c)
            if is_house(tok):
                img.alpha_composite(houses[(r, c)], (px, py - HOUSE_SHIFT * T))
                img.alpha_composite(DOORSTEP, (px + T, py + T))
            elif tok == "~":
                img.alpha_composite(obstacles[(r, c)], (px, py))
            elif tok == "f" and moving_parts:
                img.alpha_composite(LEAF, (px + T, py + T))
            elif tok.startswith("T") and moving_parts:
                # Théa à sa taille d'origine (16 x 16), centrée dans sa case de 48 x 48
                frame = HERO.crop((HERO_COL[tok[1]] * T, 0, HERO_COL[tok[1]] * T + T, T))
                img.alpha_composite(frame, (px + T, py + T))
    if meta is not None:
        meta["obstacles"] = {f"{r},{c}": ("mare" if o is POND else "trou") for (r, c), o in obstacles.items()}
        meta["cells_w"], meta["cells_h"] = cells_w, cells_h
    return img

LEVELS = [
    ("01-premiere-livraison", "Première livraison", ["T> . . M"]),
    ("02-coin-de-la-rue", "Le coin de la rue", ["T> . .\n. . .\n. . M"]),
    ("03-attention-aux-flaques", "Attention aux flaques", ["T> . . .\n~ ~ . ~\n. . . M"]),
    ("04-deux-maisons", "Deux maisons", ["T> . M\n~ ~ .\nM . ."]),
    ("05-les-feuilles", "Les feuilles", ["Tv ~ M\n. ~ .\nf . ."]),
    ("06-la-rue-qui-s-allonge", "La rue qui s'allonge", ["T> . . M", "T> . . . . M"]),
]
def render_level(slug, grids):
    """Toutes les rues d'un niveau, l'une sous l'autre, à la même largeur."""
    widest = max(2 * len(g.split("\n")[0].split()) - 1 + 2 * MARGIN for g in grids)
    parts = [render(slug, g, widest) for g in grids]
    gap = 8 if len(parts) > 1 else 0
    W = max(p.width for p in parts)
    H = sum(p.height for p in parts) + gap * (len(parts) - 1)
    out = Image.new("RGBA", (W, H), (26, 31, 26, 255))
    y = 0
    for p in parts:
        out.alpha_composite(p, (0, y)); y += p.height + gap
    return out


if __name__ == "__main__":
    OUT = sys.argv[2]
    for slug, title, grids in LEVELS:
        out = render_level(slug, grids)
        big = out.resize((out.width * ZOOM, out.height * ZOOM), Image.NEAREST)
        path = os.path.join(OUT, f"niveau-{slug}.png")
        big.save(path)
        print(path.split("/")[-1], big.size)
