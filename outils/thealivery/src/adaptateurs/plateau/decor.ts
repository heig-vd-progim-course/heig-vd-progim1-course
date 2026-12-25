// Le décor : des arbres et des plantes, jamais sur une rue ni sous un objet.

import { CELL, HOUSE_SHIFT, cornerOf, tilesIn, type Tile } from "./geometry.ts";
import type { Stamp } from "./ground.ts";
import type { Random } from "./random.ts";
import type { Plan } from "./roads.ts";
import type { StreetObjects } from "./street-objects.ts";

/** Les arbres : deux tuiles sur deux, seulement aux croisements de la grille. */
const TREES = [0, 1, 2, 3].map((i) => `decor-${String(i)}`);
/** Fleurs, souche et touffes d'herbe : une tuile, n'importe où sur l'herbe. */
const PLANTS = [4, 5, 6, 7, 8].map((i) => `decor-${String(i)}`);
/** La chance qu'un croisement de la grille porte un arbre. */
const TREE_CHANCE = 0.5;
/** Un essai de plante pour onze tuiles. */
const TILES_PER_PLANT = 11;

const key = ({ x, y }: Tile): string => `${String(x)},${String(y)}`;

/** Les tuiles prises par les obstacles, et par le toit des maisons. */
function occupied({ houses, obstacles }: StreetObjects): Set<string> {
	return new Set(
		[
			...obstacles.map(({ position }) =>
				tilesIn(cornerOf(position), CELL, CELL),
			),
			...houses.map(({ position }) => {
				const { x, y } = cornerOf(position);
				return tilesIn({ x, y: y - HOUSE_SHIFT }, CELL, HOUSE_SHIFT);
			}),
		]
			.flat()
			.map(key),
	);
}

/**
 * Un arbre, ou pas, à chaque croisement : toujours une case d'herbe entière, où
 * l'arbre est centré, donc décalé d'une demi-tuile.
 */
function plantTrees(plan: Plan, rnd: Random, taken: Set<string>): Stamp[] {
	const step = 2 * CELL;
	const crossings = tilesIn(
		{ x: 0, y: 0 },
		Math.ceil(plan.width / step),
		Math.ceil(plan.height / step),
	).map(({ x, y }) => ({ x: x * step, y: y * step }));
	return crossings.flatMap((corner) => {
		if (rnd.random() >= TREE_CHANCE) {
			return [];
		}
		tilesIn(corner, CELL, CELL).forEach((tile) => taken.add(key(tile)));
		return [
			{ sprite: rnd.choice(TREES), x: corner.x + 0.5, y: corner.y + 0.5 },
		];
	});
}

/** Des plantes tirées au hasard : celles qui tombent mal sont perdues. */
function plantFlowers(plan: Plan, rnd: Random, taken: Set<string>): Stamp[] {
	const tries = Math.floor((plan.width * plan.height) / TILES_PER_PLANT);
	return Array.from({ length: tries }, () => ({
		sprite: rnd.choice(PLANTS),
		x: rnd.randrange(0, plan.width),
		y: rnd.randrange(0, plan.height),
	})).filter((plant) => {
		const free = !plan.isDirt(plant) && !taken.has(key(plant));
		if (free) {
			taken.add(key(plant));
		}
		return free;
	});
}

export function plantDecor(
	plan: Plan,
	objects: StreetObjects,
	rnd: Random,
): Stamp[] {
	const taken = occupied(objects);
	return [...plantTrees(plan, rnd, taken), ...plantFlowers(plan, rnd, taken)];
}
