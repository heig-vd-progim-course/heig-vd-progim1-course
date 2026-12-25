// Où passent les rues : le plan des tuiles en terre.

import type { Position } from "../../domaine/street.ts";
import { CELL, MARGIN, type Tile } from "./geometry.ts";

/** Le plan d'une rue, en tuiles. */
export interface Plan {
	readonly width: number;
	readonly height: number;
	isDirt(tile: Tile): boolean;
}

interface Size {
	/** Le nombre d'intersections. */
	readonly rows: number;
	readonly cols: number;
	/** La taille du plan, en cases. */
	readonly cellsWide: number;
	readonly cellsHigh: number;
}

/**
 * Les intersections que touche une case du plan : elle-même, ou les deux bouts
 * de la rue. Aucune pour un pâté de maisons.
 */
function intersectionsOf(row: number, col: number): Position[] {
	const between = (n: number): number[] =>
		n % 2 === 0 ? [n / 2] : [(n - 1) / 2, (n + 1) / 2];
	if (row % 2 !== 0 && col % 2 !== 0) {
		return [];
	}
	return between(row).flatMap((r) =>
		between(col).map((c) => ({ row: r, col: c })),
	);
}

/**
 * Trace les rues. Une intersection qui porte un obstacle reste en herbe, et une
 * rue entre deux obstacles ne mène nulle part : elle n'est pas dessinée.
 */
export function planRoads(size: Size, obstacles: readonly Position[]): Plan {
	const blocked = ({ row, col }: Position): boolean =>
		obstacles.some((o) => o.row === row && o.col === col);
	const isRoad = (row: number, col: number): boolean =>
		row >= 0 &&
		col >= 0 &&
		row < 2 * size.rows - 1 &&
		col < 2 * size.cols - 1 &&
		!intersectionsOf(row, col).every(blocked);
	return {
		width: size.cellsWide * CELL,
		height: size.cellsHigh * CELL,
		isDirt: ({ x, y }) =>
			isRoad(Math.floor(y / CELL) - MARGIN, Math.floor(x / CELL) - MARGIN),
	};
}
