// Le sol d'une rue : l'herbe, la terre avec ses bords, et la grille en tirets.

import { CELL, tilesIn, type Tile } from "./geometry.ts";
import type { Random } from "./random.ts";
import type { Plan } from "./roads.ts";

/** Une image à poser sur une tuile. */
export interface Stamp extends Tile {
	readonly sprite: string;
}

const GRASS_DETAILS = [0, 1, 2, 3].map((i) => `grass-detail-${String(i)}`);
/** La chance qu'une tuile d'herbe porte un détail. */
const DETAIL_CHANCE = 0.12;

/** Tuile de route selon que ses voisines (haut, droite, bas, gauche) sont en terre. */
const PATH: Readonly<Record<string, string>> = {
	"1111": "12,8",
	"0111": "12,7",
	"1101": "12,9",
	"1011": "13,8",
	"1110": "11,8",
	"0110": "11,7",
	"0011": "13,7",
	"1100": "11,9",
	"1001": "13,9",
	"1010": "14,8",
	"0101": "12,10",
	"0010": "14,7",
	"1000": "14,9",
	"0100": "11,10",
	"0001": "13,10",
	"0000": "14,10",
};
const NEIGHBOURS = [
	{ dx: 0, dy: -1 },
	{ dx: 1, dy: 0 },
	{ dx: 0, dy: 1 },
	{ dx: -1, dy: 0 },
];
/** Coin d'herbe dans la terre, et la diagonale qui le révèle. */
const INNER = [
	{ tile: "17,9", dy: -1, dx: -1 },
	{ tile: "16,9", dy: -1, dx: 1 },
	{ tile: "17,8", dy: 1, dx: -1 },
	{ tile: "16,8", dy: 1, dx: 1 },
];

/** Toutes les tuiles du plan, ligne par ligne. */
function allTiles({ width, height }: Plan): Tile[] {
	return tilesIn({ x: 0, y: 0 }, width, height);
}

/** L'herbe partout, avec quelques détails là où il n'y a pas de rue. */
function grass(plan: Plan, rnd: Random): Stamp[] {
	return allTiles(plan).flatMap((tile) => {
		const base = { sprite: "grass", ...tile };
		return !plan.isDirt(tile) && rnd.random() < DETAIL_CHANCE
			? [base, { sprite: rnd.choice(GRASS_DETAILS), ...tile }]
			: [base];
	});
}

/** La tuile de terre qui s'accorde avec ses voisines. */
function dirtTile(plan: Plan, { x, y }: Tile): string {
	const isDirt = ({ dx, dy }: { dx: number; dy: number }): boolean =>
		plan.isDirt({ x: x + dx, y: y + dy });
	const around = NEIGHBOURS.map((n) => (isDirt(n) ? "1" : "0")).join("");
	const corner =
		around === "1111" ? INNER.find((inner) => !isDirt(inner)) : undefined;
	return corner?.tile ?? PATH[around] ?? "14,10";
}

function roads(plan: Plan): Stamp[] {
	return allTiles(plan)
		.filter((tile) => plan.isDirt(tile))
		.map((tile) => ({ sprite: `floor:${dirtTile(plan, tile)}`, ...tile }));
}

/**
 * La grille en tirets, sur l'herbe seulement : ses lignes passent à mi-chemin
 * entre deux intersections, un pas va d'un carreau au suivant.
 */
function dashes(plan: Plan): Stamp[] {
	const onLine = (n: number): boolean => n % (2 * CELL) === 1;
	return allTiles(plan)
		.filter((tile) => !plan.isDirt(tile))
		.flatMap((tile) => [
			...(onLine(tile.x) ? [{ sprite: "grid-v", ...tile }] : []),
			...(onLine(tile.y) ? [{ sprite: "grid-h", ...tile }] : []),
		]);
}

export function layGround(plan: Plan, rnd: Random): Stamp[] {
	return [...grass(plan, rnd), ...roads(plan), ...dashes(plan)];
}
