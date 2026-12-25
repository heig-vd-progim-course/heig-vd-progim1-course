// Les mesures du plateau. Une grille de R sur C intersections devient un plan
// de cases : une case par intersection, une par rue entre deux intersections, et
// une marge autour. Une case fait trois tuiles de côté.

import type { Position } from "../../domaine/street.ts";

/** Taille d'une tuile en pixels, tuiles par case, cases de marge. */
export const TILE = 16;
export const CELL = 3;
export const MARGIN = 1;
/**
 * Les maisons sont remontées de deux tuiles : elles bordent la rue, leur porte
 * ouvre sur l'intersection, où une dalle marque l'endroit où livrer.
 */
export const HOUSE_SHIFT = 2;

/** Un endroit du plan, en tuiles. */
export interface Tile {
	readonly x: number;
	readonly y: number;
}

/** Le nombre de cases du plan pour n intersections, marges comprises. */
export function cellsFor(n: number): number {
	return 2 * n - 1 + 2 * MARGIN;
}

/** La tuile en haut à gauche d'une intersection. */
export function cornerOf({ row, col }: Position): Tile {
	return { x: (2 * col + MARGIN) * CELL, y: (2 * row + MARGIN) * CELL };
}

/** Le centre d'une intersection, en pixels. */
export function cellCenter(position: Position): Tile {
	const { x, y } = cornerOf(position);
	const half = (CELL * TILE) / 2;
	return { x: x * TILE + half, y: y * TILE + half };
}

/** Toutes les tuiles d'un rectangle, ligne par ligne. */
export function tilesIn(
	{ x: left, y: top }: Tile,
	width: number,
	height: number,
): Tile[] {
	return Array.from({ length: width * height }, (_, i) => ({
		x: left + (i % width),
		y: top + Math.floor(i / width),
	}));
}
