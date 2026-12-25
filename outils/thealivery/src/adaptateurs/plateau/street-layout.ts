// La mise en page d'une rue : quelles tuiles dessiner, et où. Ce module ne
// dessine rien, il calcule une liste d'ordres de dessin ; la vue du plateau les
// exécute sur un canevas. Les règles sont celles de
// conception/jeu/niveaux/generer.py, tirage au hasard compris : l'ordre des
// tirages ne doit pas changer.

import { gridRows } from "../../domaine/street-parser.ts";
import { plantDecor } from "./decor.ts";
import { HOUSE_SHIFT, TILE, cellsFor, cornerOf } from "./geometry.ts";
import { layGround, type Stamp } from "./ground.ts";
import { seededRandom } from "./random.ts";
import { planRoads } from "./roads.ts";
import { placeObjects, seedOf, type StreetObjects } from "./street-objects.ts";

export interface StreetLayout {
	readonly width: number;
	readonly height: number;
	/** Le décor fixe : sol, routes, décor, maisons, obstacles. En pixels. */
	readonly background: readonly Stamp[];
}

/** La largeur commune des rues d'un niveau, en cases. */
export function widestCells(grids: readonly string[]): number {
	return Math.max(
		...grids.map((grid) => cellsFor(gridRows(grid)[0]?.length ?? 0)),
	);
}

/**
 * Les maisons, avec leur dalle, et les obstacles, sur les intersections, dans
 * l'ordre de lecture.
 */
function placeStamps({ houses, obstacles }: StreetObjects): Stamp[] {
	const stamps = [
		...houses.map(({ position, sprite }) => {
			const { x, y } = cornerOf(position);
			const house = { sprite, x, y: y - HOUSE_SHIFT };
			const doorstep = { sprite: "doorstep", x: x + 1, y: y + 1 };
			return { position, images: [house, doorstep] };
		}),
		...obstacles.map(({ position, sprite }) => ({
			position,
			images: [{ sprite, ...cornerOf(position) }],
		})),
	];
	stamps.sort(
		({ position: a }, { position: b }) => a.row - b.row || a.col - b.col,
	);
	return stamps.flatMap(({ images }) => images);
}

export function layoutStreet(
	levelId: string,
	gridText: string,
	minCellsWide = 0,
): StreetLayout {
	const rows = gridRows(gridText);
	const cols = rows[0]?.length ?? 0;
	const objects = placeObjects(levelId, rows);
	const plan = planRoads(
		{
			rows: rows.length,
			cols,
			cellsWide: Math.max(cellsFor(cols), minCellsWide),
			cellsHigh: cellsFor(rows.length),
		},
		objects.obstacles.map(({ position }) => position),
	);
	const rnd = seededRandom(seedOf(levelId, rows));
	const stamps = [
		...layGround(plan, rnd),
		...plantDecor(plan, objects, rnd),
		...placeStamps(objects),
	];
	return {
		width: plan.width * TILE,
		height: plan.height * TILE,
		background: stamps.map(({ sprite, x, y }) => ({
			sprite,
			x: x * TILE,
			y: y * TILE,
		})),
	};
}
