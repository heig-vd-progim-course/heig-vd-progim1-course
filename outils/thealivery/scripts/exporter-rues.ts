// Exporte la mise en page des rues de référence, pour que
// atlas/comparer-rendu.py la compare au rendu de generer.py.
import {
	layoutStreet,
	widestCells,
} from "../src/adaptateurs/plateau/street-layout.ts";
import { placeObjects } from "../src/adaptateurs/plateau/street-objects.ts";
import { gridRows } from "../src/domaine/street-parser.ts";

const LEVELS: [string, string[]][] = [
	["01-premiere-livraison", ["T> . . M"]],
	["02-coin-de-la-rue", ["T> . .\n. . .\n. . M"]],
	["03-attention-aux-flaques", ["T> . . .\n~ ~ . ~\n. . . M"]],
	["04-deux-maisons", ["T> . M\n~ ~ .\nM . ."]],
	["05-les-feuilles", ["Tv ~ M\n. ~ .\nf . ."]],
	["06-la-rue-qui-s-allonge", ["T> . . M", "T> . . . . M"]],
	["essai-07-deux-commandes", ["T> .  M2 .  M1"]],
	["essai-08-le-demi-tour", ["M  .  T> .  M"]],
];

const out = LEVELS.flatMap(([id, grids]) =>
	grids.map((grid) => ({
		id,
		grid,
		layout: layoutStreet(id, grid, widestCells(grids)),
	})),
);
console.log(
	JSON.stringify(
		out.map(({ id, grid, layout }) => ({
			id,
			grid,
			width: layout.width,
			height: layout.height,
			background: layout.background,
			obstacles: Object.fromEntries(
				placeObjects(id, gridRows(grid)).obstacles.map(
					({ position: { row, col }, sprite }) => [
						`${String(row)},${String(col)}`,
						sprite,
					],
				),
			),
		})),
	),
);
