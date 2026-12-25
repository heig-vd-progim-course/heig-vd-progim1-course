// Les objets d'une rue : quelle maison, et quel obstacle, à chaque
// intersection. Le tirage dépend de la grille, pas du décor : changer le décor
// ne déplace pas les objets.

import type { ObstacleChooser } from "../../domaine/street-parser.ts";
import { gridRows } from "../../domaine/street-parser.ts";
import type { ObstacleKind, Position } from "../../domaine/street.ts";
import { seededRandom } from "./random.ts";

const HOUSES = ["house-0", "house-1", "house-2"];
const OBSTACLES: readonly ObstacleKind[] = ["pond", "hole"];
const HOUSE = /^M[1-9]?$/u;

/** Un objet posé sur une intersection. */
interface Placed<T> {
	readonly position: Position;
	readonly sprite: T;
}

export interface StreetObjects {
	readonly houses: readonly Placed<string>[];
	readonly obstacles: readonly Placed<ObstacleKind>[];
}

/** La graine d'une rue : le même niveau donne toujours le même dessin. */
export function seedOf(
	levelId: string,
	rows: readonly (readonly string[])[],
): string {
	return `${levelId}\n${rows.map((row) => row.join(" ")).join("\n")}`;
}

/** Les intersections dont le symbole convient, ligne par ligne. */
function find(
	rows: readonly (readonly string[])[],
	accepts: (symbol: string) => boolean,
): Position[] {
	return rows.flatMap((symbols, row) =>
		symbols.flatMap((symbol, col) => (accepts(symbol) ? [{ row, col }] : [])),
	);
}

/** Tire les obstacles, puis les maisons. */
export function placeObjects(
	levelId: string,
	rows: readonly (readonly string[])[],
): StreetObjects {
	const rnd = seededRandom(`${seedOf(levelId, rows)}:objets`);
	const obstacles = find(rows, (symbol) => symbol === "~").map((position) => ({
		position,
		sprite: rnd.choice(OBSTACLES),
	}));
	const houses = find(rows, (symbol) => HOUSE.test(symbol)).map((position) => ({
		position,
		sprite: rnd.choice(HOUSES),
	}));
	return { obstacles, houses };
}

/** La sorte de chaque obstacle, telle que le plateau la dessine. */
export function obstacleChooser(
	levelId: string,
	gridText: string,
): ObstacleChooser {
	const { obstacles } = placeObjects(levelId, gridRows(gridText));
	return ({ row, col }) =>
		obstacles.find(
			({ position }) => position.row === row && position.col === col,
		)?.sprite ?? "pond";
}
